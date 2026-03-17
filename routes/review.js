const express = require("express");
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview } = require("../middlewares/validateReview.js");
const { isLoggedIn } = require("../middlewares/isLoggedIn.js");
const { isReviewAuthor } = require("../middlewares/isAuthor.js");
const reviewController = require("../controllers/review.js")

const router = express.Router({ mergeParams: true }); // mergeparams : true because we have to merge parent route with child

// Reviews
// Reviews post Route :-
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview),
);

// Reviews Delete Route :-
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview), 
);

module.exports = router;
