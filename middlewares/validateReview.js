const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");

// Middelware for validation Review Schema : use while validation
module.exports.validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  // console.log(error);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};