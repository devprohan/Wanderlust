const Listing = require("../models/listing.js");

module.exports.isOwner = async (req, res, next) => {
  let {id} = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("Error", "You are not the owner of this listing");
    return res.redirect(`/listings/${id}`);
  }
  next();
};
