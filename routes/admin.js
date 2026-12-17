
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isAdmin } = require("../middleware.js");

const adminController = require("../controllers/admin.js");

// Admin dashboard
router.get(
    "/",
    isLoggedIn,
    isAdmin,
    wrapAsync(adminController.dashboard)
);

// All users
router.get(
    "/user",
    isLoggedIn,
    isAdmin,
    wrapAsync(adminController.allUser)
);

// All reviews
router.get(
    "/allreviews",
    isLoggedIn,
    isAdmin,
    wrapAsync(adminController.allReview)
);

// Delete user
router.delete(
    "/users/:userId",
    isLoggedIn,
    isAdmin,
    wrapAsync(adminController.deleteUser)
);

module.exports = router;
