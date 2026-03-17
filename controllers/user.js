const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup");
};

module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    const newUser = await new User({ username, email });

    const registeredUser = await User.register(newUser, password);
    // console.log(registeredUser);

    // Automatically Login After The Sign Up :-
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("Success", "Welcome to the Wanderlust");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("Error", e.message);
    res.redirect("/signup");
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login");
};

module.exports.login = async (req, res) => {
  req.flash("Success", "Welcome Back To WanderLust!");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }
    req.flash("Success", "You are logged out!");
    res.redirect("/listings");
  });
};
