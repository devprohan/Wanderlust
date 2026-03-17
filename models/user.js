const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
});

// ⚠️ IMPORTANT:
// Hume username aur password manually add karne ki zarurat nahi hai
// passportLocalMongoose automatically:
// - username field add karta hai
// - hashed password store karta hai
// - authenticate() method deta hai
// - register() method deta hai
// - serializeUser() & deserializeUser() deta hai

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
