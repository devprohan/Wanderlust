const express = require("express");
const wrapAsync = require("../utils/wrapAsync.js");
const { validateListing } = require("../middlewares/validateListing.js");
const { isLoggedIn } = require("../middlewares/isLoggedIn.js");
const { isOwner } = require("../middlewares/isOwner.js");
const listingController = require("../controllers/listings.js");
// Multer :-  Used to Parse Multipart/form data used for uploading files
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

const router = express.Router();

// Index Route and Create Route :-
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(listingController.createListing),
  );

//  New Listing :
router.get("/new", isLoggedIn, listingController.renderNewForm);

// Show Route, Update Route and Delete Route
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(listingController.updateListing),
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// Edit Route :
router.get(
  "/:id/edit",
  isLoggedIn,
  wrapAsync(listingController.renderEditForm),
);

module.exports = router;
