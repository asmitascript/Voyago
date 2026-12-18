const Listing = require("../models/listings");
const GEOAPIFY_KEY = process.env.GEOAPIFY_KEY;

const categoryKeywords = [
  "mountains", "cozy beach", "resorts", "hotels",
  "forest", "castle", "farms", "cities",
  "camping", "island"
];

// Makes user text safe inside a regular expression (stops "(" or "[" from crashing the search)
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Partial-match search, used for multi-word queries and as a fallback
function buildRegexFilter(base, words) {
  const filter = { ...base, $or: [] };
  for (const word of words) {
    const regex = new RegExp(escapeRegex(word), "i");
    filter.$or.push(
      { title: { $regex: regex } },
      { location: { $regex: regex } },
      { country: { $regex: regex } },
      { description: { $regex: regex } }
    );
  }
  return filter;
}
// Index
module.exports.index = async (req, res) => {
  try {
    const rawQuery = typeof req.query.q === "string" ? req.query.q : "";
    const q = rawQuery.trim().toLowerCase();
    const category =
      typeof req.query.category === "string" ? req.query.category.trim().toLowerCase() : "";

    // Filters that always apply
    const base = {};
    if (category) base.category = category;

    // Work out the search words (a recognised category phrase becomes a category filter)
    let words = [];
    if (q) {
      let text = q;
      const categoryMatch = categoryKeywords.find((cat) => text.includes(cat));
      if (categoryMatch && !base.category) {
        base.category = categoryMatch;
        text = text.replace(categoryMatch, " ");
      }
      words = text
        .split(/\s+/)
        .map((w) => w.replace(/["\\]/g, "").replace(/^-+/, ""))
        .filter(Boolean);
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = 9;

    // Count, clamp the page number, then fetch one page, for a given filter
    const runQuery = async (filter, ranked) => {
      const isEmpty = Object.keys(filter).length === 0;
      const total = isEmpty
        ? await Listing.estimatedDocumentCount() // metadata only, no scan
        : await Listing.countDocuments(filter);
      const totalPages = Math.ceil(total / limit);
      const currentPage = Math.min(page, Math.max(1, totalPages));
      const skip = (currentPage - 1) * limit;

      const cursor = ranked
        ? Listing.find(filter, { score: { $meta: "textScore" } }).sort({ score: { $meta: "textScore" }, _id: 1 })
        : Listing.find(filter).sort({ _id: 1 });
      const listings = await cursor.populate("owner").skip(skip).limit(limit);

      return { listings, totalPages, currentPage };
    };

    let result;
    if (words.length === 1) {
      // One word: fast path through the text index
      result = await runQuery({ ...base, $text: { $search: words[0] } }, true);
      if (result.listings.length === 0 && result.totalPages === 0) {
        // No whole-word match; fall back to partial matching ("lis" finds Lisbon)
        result = await runQuery(buildRegexFilter(base, words), false);
      }
    } else if (words.length > 1) {
      result = await runQuery(buildRegexFilter(base, words), false);
    } else {
      result = await runQuery(base, false);
    }

    res.render("listings/index.ejs", {
      allListings: result.listings,
      selectedCategory: base.category || "",
      query: rawQuery,
      currentPage: result.currentPage,
      totalPages: result.totalPages,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

//user listing Index
module.exports.myListings = async (req, res) => {
  try {
    // req.user._id comes from Passport (if using passport.js)
    const userId = req.user._id;

    // Find listings owned by the logged-in user
    const listings = await Listing.find({ owner: userId }).sort({ createdAt: -1 });

    res.render("listings/userlisting.ejs", { listings });
  } catch (err) {
    // console.error("Error loading user's listings:", err);
    res.status(500).send("Internal Server Error");
  }
};

//New Route
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs"); 
};

//Show route
module.exports.showListing = async (req, res)=>{
   let {id} = req.params;
   const listing = await Listing.findById(id)
   .populate({path: "reviews", 
        populate: {
            path: "author"
        }
    })
   .populate("owner")
    .select("+category");

   if(!listing){
    req.flash("error", "Sorry! Listing you requested does not exits!");
    return res.redirect("/listings");
   }
   res.render("listings/show.ejs", {
    listing,
    GEOAPIFY_KEY,
    currUser: req.user,
  });
};


//Create Route
module.exports.create = async (req, res) => {
  try {
    // Extract location from the form
    const location = req.body.listing.location;

    // Call Geoapify forward geocoding API
    const geoUrl = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
      location
    )}&apiKey=${process.env.GEOAPIFY_KEY}`;

    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.features || geoData.features.length === 0) {
      req.flash("error", "Could not geocode the provided location.");
      return res.redirect("/listings/new");
    }

    const geometry = geoData.features[0].geometry; // GeoJSON format
    // console.log("Geoapify geometry:", geometry);

    // Handle image upload if present
    let image = {};
    if (req.file) {
      image = {
        url: req.file.path,
        filename: req.file.filename,
      };
    }

    // Create new listing
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    if (req.file) newListing.image = image;
    newListing.geometry = geometry;

    // Save to DB
    await newListing.save();

    req.flash("success", "New Listing Created!");
    res.redirect("/listings");

  } catch (err) {
    // console.error("Error creating listing:", err);
    req.flash("error", "Something went wrong while creating the listing.");
    res.redirect("/listings");
  }
};


//Edit route
module.exports.edit = async(req, res)=>{
  let {id} = req.params;
  const listing = await Listing.findById(id);
  if(!listing){
      req.flash("error", "Listing you requested does not exist!");
      return res.redirect("/listings");
  }
  res.render("listings/edit.ejs", { listing });
};

//Update
module.exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }

    // Update coordinates if location has changed
    if (req.body.listing.location && req.body.listing.location !== listing.location) {
      const location = req.body.listing.location;
      const geoUrl = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
        location
      )}&apiKey=${process.env.GEOAPIFY_KEY}`;

      const geoResponse = await fetch(geoUrl);
      const geoData = await geoResponse.json();

      if (geoData.features && geoData.features.length > 0) {
        listing.geometry = geoData.features[0].geometry;
        // console.log("Updated coordinates:", listing.geometry);
      } else {
        req.flash("warning", "Could not geocode the new location. Coordinates not updated.");
      }
    }

    // Update listing fields
    Object.assign(listing, req.body.listing);

    // Update image if uploaded
    if (req.file) {
      listing.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
    }

    await listing.save();
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
  } catch (err) {
    // console.error(err);
    req.flash("error", "Something went wrong while updating the listing.");
    res.redirect("/listings");
  }
};


//Delete 
module.exports.delete = async(req, res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted successfully!");
    res.redirect("/listings");
};