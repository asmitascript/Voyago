
const User = require("../models/user.js");

// Signup page
module.exports.signUp = (req, res) => {
    res.render("users/signup.ejs");
};

// Register user
module.exports.postSignUp = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        const newUser = new User({ email, username });

        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }

            req.flash("success", "Welcome to Voyago!");
            res.redirect("/listings");
        });

    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup");
    }
};

// Login page
module.exports.login = (req, res) => {
    res.render("users/login.ejs");
};

// Login success
module.exports.postLogIn = (req, res) => {
    req.flash("success", "Welcome back to Voyago!");

    const redirectUrl = res.locals.redirectUrl || "/listings";

    delete req.session.redirectUrl;

    res.redirect(redirectUrl);
};

// Logout
module.exports.logOut = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.flash("success", "You have successfully logged out!");
        res.redirect("/listings");
    });
};
