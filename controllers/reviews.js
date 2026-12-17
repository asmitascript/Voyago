
const Listing = require("../models/listings.js");
const Review = require("../models/review.js");

// Create review
module.exports.postReview = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    const newReview = new Review(req.body.review);

    newReview.author = req.user._id;
    newReview.listing = listing._id;

    listing.reviews.push(newReview._id);

    await newReview.save();
    await listing.save();

    req.flash("success", "Thank you for adding a new review!");
    res.redirect(`/listings/${listing._id}`);
};

// Delete review
module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    await Review.findOneAndDelete({
        _id: reviewId,
        listing: id
    });

    listing.reviews.pull(reviewId);
    await listing.save();

    req.flash("success", "Review deleted successfully!");
    res.redirect(`/listings/${id}`);
};
