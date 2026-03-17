const Review = require("../models/review.js");

module.exports.isReviewAuthor = async (req, res, next) => {
  let { reviewId, id } = req.params;
  let review = await Review.findById(reviewId);
  if (!review.author._id.equals(res.locals.currUser._id)) {
    req.flash("Error", "You are Not the author of this review");
    return res.redirect(`/listings/${id}`);
  }
  next();
};
