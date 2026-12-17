const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");

const {
    saveRedirectUrl,
    redirectIfLoggedIn,
    isLoggedIn
} = require("../middleware.js");

const userController = require("../controllers/users.js");

const {
    loginLimiter,
    signupLimiter
} = require("../rateLimiter.js");

// Signup
router.route("/signup")
    .get(redirectIfLoggedIn, userController.signUp)
    .post(
        redirectIfLoggedIn,
        signupLimiter,
        wrapAsync(userController.postSignUp)
    );

// Login
router.route("/login")
    .get(redirectIfLoggedIn, userController.login)
    .post(
        redirectIfLoggedIn,
        loginLimiter,
        saveRedirectUrl,
        passport.authenticate("local", {
            failureRedirect: "/login",
            failureFlash: true
        }),
        userController.postLogIn
    );


// Logout
router.post(
    "/logout",
    isLoggedIn,
    userController.logOut
);

module.exports = router;
