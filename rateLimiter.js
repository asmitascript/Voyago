
const rateLimit = require("express-rate-limit");

// Login: maximum 5 attempts per 15 minutes
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: "Too many login attempts. Please try again after 15 minutes."
});

// Signup: maximum 5 attempts per hour
const signupLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: "Too many signup attempts. Please try again later."
});

module.exports = { loginLimiter, signupLimiter };
