const mongoSanitize = require("express-mongo-sanitize");

// Express 5 makes req.query read-only, so the stock middleware crashes.
// This version cleans req.body in place and swaps in a cleaned copy of req.query.
module.exports = (req, res, next) => {
    if (req.body) {
        mongoSanitize.sanitize(req.body);
    }

    const cleanQuery = mongoSanitize.sanitize({ ...req.query });
    Object.defineProperty(req, "query", {
        value: cleanQuery,
        writable: true,
        configurable: true,
        enumerable: true,
    });

    next();
};