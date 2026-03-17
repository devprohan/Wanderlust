const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");

// Middelware for validation Listing Schema : use while validation
module.exports.validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  // console.log(error);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};
