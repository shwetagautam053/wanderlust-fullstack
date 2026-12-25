// if (process.env.NODE_ENV != "production") {
//   require("dotenv").config();
// }
// console.log(process.env.SECRET);

// const path = require("path");
// const express = require("express");
// const app = express();
// const methodOverride = require("method-override");
// const ejsMate = require("ejs-mate");
// const session = require("express-session");
// const mongoose = require("mongoose");
// const flash = require("connect-flash");
// const passport = require("passport");
// const LocalStrategy = require("passport-local");

// const ExpressError = require("./utils/ExpressError.js");

// // const session = require("express-session");
// const MongoStore = require("connect-mongo");

// const User = require("./models/user.js");

// const listingRouter = require("./routes/listing.js");
// const reviewRouter = require("./routes/review.js");
// const userRouter = require("./routes/user.js");

// // const MONGO_URI = "mongodb://127.0.0.1:27017/wanderlustnew";
// const dbUrl = process.env.ATLASDB_URL;
// main()
//   .then(() => {
//     console.log("Connected to MongoDB");
//   })
//   .catch((err) => {
//     console.log("Error connecting to MongoDB", err);
//   });

// async function main() {
//   await mongoose.connect(dbUrl);
// }

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "./views"));
// app.engine("ejs", ejsMate);
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.use(express.static(path.join(__dirname, "public")));
// app.use(
//   "/bootstrap",
//   express.static(path.join(__dirname, "node_modules/bootstrap/dist")),
// );

// const store = MongoStore.create({
//   mongoUrl: dbUrl,
//   crypto: {
//     secret: "mysupersecretcode",
//   },
//   touchAfter: 24 * 60 * 60, // time period in seconds
// });
// store.on("error", (err) => {
//   console.log("SESSION STORE ERROR", err);
// });
// const sessionOptions = {
//   store,
//   secret: "mysupersecretcode",
//   resave: false,
//   saveUninitialized: true,
//   cookie: {
//     expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
//     maxAge: 7 * 24 * 60 * 60 * 1000,
//     httpOnly: true,
//   },
// };

// // const store = MongoStore.create({
// //   mongoUrl: dbUrl,
// //   crypto: {
// //     secret: "mysupersecretcode",
// //   },
// //   touchAfter: 24 * 60 * 60, // time period in seconds
// // });

// app.use(session(sessionOptions));
// app.use(flash());

// app.use(passport.initialize());
// app.use(passport.session());
// passport.use(new LocalStrategy(User.authenticate()));
// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());

// app.use((req, res, next) => {
//   res.locals.success = req.flash("success");
//   res.locals.error = req.flash("error");
//   res.locals.currUser = req.user;
//   next();
// });

// // app.get("/", (req, res) => {
// //   res.send("Hello I am root");
// // });

// app.use("/listings", listingRouter);
// app.use("/listings/:id/reviews", reviewRouter);
// app.use("/", userRouter);

// app.all("/*splat", (req, res, next) => {
//   next(new ExpressError(404, "Page Not Found!"));
// });

// // Error handler (UPDATED)
// // app.use((err, req, res, next) => {
// //   console.log("ERROR:", err); // terminal me asli error print hoga
// //   let { statusCode = 500, message } = err;
// //   if (!message) message = err.error?.message || "Something went wrong!";
// //   res.status(statusCode).render("error.ejs", { message });
// // });

// app.listen(8080, () => {
//   console.log("Server is running on port 8080");
// });
// app.use((err, req, res, next) => {
//   console.log("---- ERROR START ----");
//   console.log(err);
//   console.log("---- ERROR END ----");
//   const statusCode = err.statusCode || 500;
//   const message = err.message || "Something went wrong!";
//   res.status(statusCode).render("error.ejs", { message });
// });

if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}

const path = require("path");
const express = require("express");
const app = express();
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const connectMongo = require("connect-mongo");
const MongoStore =
  connectMongo.MongoStore || connectMongo.default || connectMongo;
const mongoose = require("mongoose");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const ExpressError = require("./utils/ExpressError.js");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const dbUrl = process.env.ATLASDB_URL;
const secret = process.env.SECRET || "mysupersecretcode";

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB", err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use(
  "/bootstrap",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist")),
);

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 60 * 60, // seconds
});

store.on("error", (err) => {
  console.log("SESSION STORE ERROR", err);
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000, // milliseconds
    httpOnly: true,
  },
};

// Default values, so error.ejs can render even if session or passport fails
app.use((req, res, next) => {
  res.locals.success = [];
  res.locals.error = [];
  res.locals.currUser = null;
  next();
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Real values
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

app.all("/*splat", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

// Error handler
app.use((err, req, res, next) => {
  console.log("---- ERROR START ----");
  console.log(err);
  console.log("---- ERROR END ----");
  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong!";
  res.status(statusCode).render("error.ejs", { message });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
