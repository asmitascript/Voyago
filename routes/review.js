
const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");

const {
    isLoggedIn,
    isReviewAuthorOrAdmin
} = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

// Review validation
const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);

    if (error) {
        const errmsg = error.details
            .map(el => el.message)
            .join(", ");

        throw new ExpressError(errmsg, 400);
    }

    next();
};

// Create review
router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.postReview)
);

// Delete review
router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthorOrAdmin,
    wrapAsync(reviewController.deleteReview)
);

module.exports = router;
