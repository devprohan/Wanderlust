const express = require("express");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middlewares/isLoggedIn.js");
const userController = require("../controllers/user.js");

const router = express.Router();

// ✅ SignUp (Get and Post):-
router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signup));

// ✅ Sign-In (Get and Post):- // Here we used passport.authenticate() middelware to check if user alredy exists or not
router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    wrapAsync(userController.login),
  );

// ✅ Sign - Out :-
router.get("/logout", userController.logout);

module.exports = router;
