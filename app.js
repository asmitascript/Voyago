if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const sanitizeRequest = require("./utils/sanitize.js");

const listingController = require("./controllers/listings.js");
const wrapAsync = require("./utils/wrapAsync.js");

const resizeImage = require("./utils/imageUrl.js");


const User = require("./models/user.js");
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const adminRouter = require("./routes/admin.js");

const isProd = process.env.NODE_ENV === "production";
const isTest = process.env.NODE_ENV === "test";

const app = express();
app.set("trust proxy", 1);
app.locals.img = resizeImage; // usable in any EJS view as img(url, width)

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Security headers. Starts in report-only mode so nothing breaks;
// check the browser console, adjust the lists, then set reportOnly: false.
app.use(
    helmet({
        contentSecurityPolicy: {
            useDefaults: true,
            reportOnly: true,
            directives: {
                "script-src": ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com"],
                "style-src": ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com", "https://fonts.googleapis.com"],
                "font-src": ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com", "https://cdn.jsdelivr.net"],
                "img-src": ["'self'", "data:", "blob:", "https://res.cloudinary.com", "https://images.unsplash.com", "https://*.geoapify.com"],
                "connect-src": ["'self'", "https://api.geoapify.com", "https://maps.geoapify.com"],
            },
        },
    })
);

app.use(express.urlencoded({ extended: true }));
app.use(sanitizeRequest);
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// Sessions: Mongo store in dev/prod, in-memory store in tests
const store = isTest
    ? undefined
    : MongoStore.create({
          mongoUrl: process.env.ATLASDB_URL,
          crypto: { secret: process.env.SECRET_KEY },
          touchAfter: 24 * 60 * 60,
      });
if (store) {
    store.on("error", (err) => console.error("Mongo session store error:", err));
}

app.use(
    session({
        store,
        secret: process.env.SECRET_KEY,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: isProd,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        },
    })
);
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

// Rate limit login/signup (POST only). Must come after session + flash.
// Check these paths against your routes/user.js.
if (!isTest) {
    const authLimiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 10,
        standardHeaders: true,
        legacyHeaders: false,
        skipSuccessfulRequests: true,
        handler: (req, res) => {
            req.flash("error", "Too many attempts. Please try again in 15 minutes.");
            res.redirect("/login");
        },
    });
    app.post(["/login", "/signup"], authLimiter);
}

app.use("/", userRouter);

// Homepage
app.get("/", wrapAsync(listingController.index));

// Listing routes
app.use("/listings", listingRouter);

// Reviews
app.use("/listings/:id/reviews", reviewRouter);

// Admin
app.use("/admin", adminRouter);

app.use((req, res) => {
    res.status(404).render("undefined/sample", {
        message: "Oops! Looks like this page went on vacation.",
    });
});

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const statusCode = err.statusCode || 500;
    if (statusCode === 500) console.error(err);
    const message =
        statusCode === 500 && isProd
            ? "Something went wrong"
            : err.message || "Something went wrong";
    res.status(statusCode).send(message);
});

module.exports = app;