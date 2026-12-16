
const Listing = require("./models/listings");
const Review = require("./models/review");

// Authentication middleware
module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be signed in first!");
        return res.redirect("/login");
    }

    next();
};


// Save the original URL before login
module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }

    next();
};


// Prevent authenticated users from accessing login/register pages
module.exports.redirectIfLoggedIn = (req, res, next) => {
    if (req.isAuthenticated()) {
        return res.redirect("/listings");
    }

    next();
};


// Listing owner authorization
module.exports.isOwner = async (req, res, next) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    if (!listing.owner.equals(req.user._id)) {
        req.flash("error", "You don't have permission to modify this listing");
        return res.redirect(`/listings/${id}`);
    }

    next();
};


// Review author authorization
module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params;

    const review = await Review.findOne({
        _id: reviewId,
        listing: id
    });

    if (!review) {
        req.flash("error", "Review not found");
        return res.redirect(`/listings/${id}`);
    }

    if (!review.author.equals(req.user._id)) {
        req.flash("error", "You don't have permission to modify this review");
        return res.redirect(`/listings/${id}`);
    }

    next();
};


// Admin authorization
module.exports.isAdmin = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.flash("error", "You must be logged in first!");
        return res.redirect("/login");
    }

    if (req.user.role !== "admin") {
        req.flash("error", "Access denied. Admins only.");
        return res.redirect("/listings");
    }

    next();
};


// Listing owner OR admin authorization
module.exports.isOwnerOrAdmin = async (req, res, next) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    if (
        listing.owner.equals(req.user._id) ||
        req.user.role === "admin"
    ) {
        return next();
    }

    req.flash("error", "You don't have permission to modify this listing");
    return res.redirect(`/listings/${id}`);
};


// Review author OR admin authorization
module.exports.isReviewAuthorOrAdmin = async (req, res, next) => {
    const { id, reviewId } = req.params;

    const review = await Review.findOne({
        _id: reviewId,
        listing: id
    });

    if (!review) {
        req.flash("error", "Review not found");
        return res.redirect(`/listings/${id}`);
    }

    if (
        review.author.equals(req.user._id) ||
        req.user.role === "admin"
    ) {
        return next();
    }

    req.flash("error", "You don't have permission to modify this review");
    return res.redirect(`/listings/${id}`);
};
