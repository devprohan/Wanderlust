
if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate"); // use for templating
const ExpressError = require("./utils/ExpressError.js");
const listingsRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
// const cookieParser = require("cookie-parser");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("./models/user.js");

const app = express();
const port = 8080;

// mongodb Local connection ✅
// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// MongoDB Atlas Connection ✅
const dbUrl = process.env.ATLASDB_URL;


// ejs setup ✅
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// ejs mate setup ✅
app.engine("ejs", ejsMate);

// static (public) folder setup :
app.use(express.static(path.join(__dirname, "/public")));

// ✅ cookiParser middelware :-

// For Simple cookie:-
// app.use(cookieParser());

// for SignedCookies :-
// app.use(cookieParser("secretcode"));

// ✅ session middelware :-

// session store using connect-mongo
const store = new MongoStore({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SESSION_SECRET || "mysupersecretstring",
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOptions = {
  store,
  secret: process.env.SESSION_SECRET || "mysupersecretstring",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));

// Passport Middelware:-
app.use(passport.initialize());
app.use(passport.session());

// Passport bhai, username-password DB se check kar lena :-
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ✅ flash Middelware :-
app.use(flash());

app.use((req, res, next) => {
  res.locals.success = req.flash("Success");
  res.locals.error = req.flash("Error");
  res.locals.currUser = req.user;
  next();
});

// middelware setup
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

async function main() {
  await mongoose.connect(dbUrl);
}

main()
  .then(() => {
    console.log("Connected To DB ✅");
  })
  .catch((err) => console.log(err));

// Routes ✅
// Listing Routes :
app.use("/listings", listingsRouter);

// Review Routes :
app.use("/listings/:id/reviews", reviewRouter);

// User Routes :
app.use("/", userRouter);

// ✅ cookies routes :-
// Sending Cookies :-
// app.get("/getcookies", (req, res) => {
//   res.cookie("greet", "Namaste");
//   res.cookie("madeIn", "India");
//   res.send("sent u some Cookies!");
// });

// req cookies :-

// app.get("/getcookies", (req, res) => {
//   // console.log(req.cookies);
//   // deconstruct cookies and default values :-
//   let {name = "Rahul", address} = req.cookies;
//   console.log(name, address);
//   res.send("Got the Cookies");
// });

// Sending SignedCookies :-
// app.get("/getsignedcookies", (req, res) => {
//   res.cookie("color", "red", { signed: true });
//   res.send("send signed cookies")
// });

// verify and request signed cookies :-
// app.get("/verify", (req, res) => {
//   // console.log(req.cookies); // for normal cookies
//   console.log(req.signedCookies); // for signed
//   res.send("verified");
// });

// ✅ Session ke liye route  + ✅ Connect-Flash:-

// app.get("/reqcount", (req, res) => {
//   if (req.session.count) {
//     req.session.count++;
//   } else {
//     req.session.count = 1;
//   }
//   res.send(`you sent a request ${req.session.count} times`);
// });

// app.get("/test", (req, res) => {
//   res.send(`test successful!`);
// });

// app.get("/register", (req, res) => {
//   let { name = "anonymous" } = req.query;
//   req.session.name = name;
//   if (name === "anonymous") {
//     req.flash("Error", "User Not Registerd SuccessFully!");
//   } else {
//     req.flash("Success", "User Registerd SuccessFully!");
//   }
//   res.redirect("/hello");
// });

// app.get("/hello", (req, res) => {
//   res.render("page.ejs", { name: req.session.name });
// });

// for unauthorized routes
app.all(/.*/, (req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

// custom error handler using ExpressError :-  Kahin se bhi aaya hua error yahin handle hota hai
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something Went Wrong" } = err;
  res.status(statusCode).render("error.ejs", { err });

  // Alternative: sirf text response bhejna ho to :-
  // res.status(statusCode).send(message);
});

app.listen(port, () =>
  console.log(`Server Is Listening On The Port: ${port}✅`),
);
