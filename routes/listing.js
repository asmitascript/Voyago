const express = require("express");
const router = express.Router();

const Listing = require("../models/listings.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");

const {
    isLoggedIn,
    isOwner,
    isOwnerOrAdmin
} = require("../middleware.js");

const listingController = require("../controllers/listings.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");

const upload = multer({ storage });

// Listing validation
const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);

    if (error) {
        const errmsg = error.details
            .map(el => el.message)
            .join(", ");

        throw new ExpressError(errmsg, 400);
    }

    next();
};

// Index
router.get(
    "/",
    wrapAsync(listingController.index)
);

// Create listing
router.post(
    "/",
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.create)
);

// User listings
router.get(
    "/user",
    isLoggedIn,
    wrapAsync(listingController.myListings)
);

// New listing form
router.get(
    "/new",
    isLoggedIn,
    listingController.renderNewForm
);

// Edit listing form
router.get(
    "/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.edit)
);

// Show listing
router.get(
    "/:id",
    wrapAsync(listingController.showListing)
);

// Update listing
router.put(
    "/:id",
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.update)
);

// Delete listing
router.delete(
    "/:id",
    isLoggedIn,
    isOwnerOrAdmin,
    wrapAsync(listingController.delete)
);

module.exports = router;
