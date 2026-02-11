// dotenv configuration
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

// Imports
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const passport = require("passport");
const LocalStrategy = require("passport-local");

// Model

const User = require("./models/users");

// Routes
const campgrounds = require("../server/routes/campground");
const reviews = require("../server/routes/reviews");
const users = require("../server/routes/users");

// Utils

const ExpressError = require("./utils/error_handler/ExpressError");

const app = express();
const port = 3000; //localhost port

// Database connections
const dbUrl = process.env.DB_URL || "mongodb://127.0.0.1:27017/yelp-camp";
const db = mongoose.connection;
mongoose.connect(dbUrl);
db.on("error", console.error.bind(console, "connection error"));
db.once("open", () => {
  console.log("Database connected!");
});

// const whiteList = [
//   "http://localhost:5173",
//   "https://yelpcamp-0xlg.onrender.com",
// ];

// const corsOptions = {
//   origin: function (origin, callback) {
//     if (!origin || whiteList.indexOf(origin) !== -1) {
//       callback(null, true);
//     } else {
//       callback(new Error("Not allowed by CORS"));
//     }
//   },
//   credentials: true,
// };

// Middleware

app.use(
  cors({
    origin: "https://yelpcamp-0xlg.onrender.com",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Helmet.js

const scriptSrcUrls = [
  "https://api.tiles.mapbox.com/",
  "https://api.mapbox.com/",
  "blob:",
];

const styleSrcUrls = [
  "https://api.mapbox.com/",
  "https://api.tiles.mapbox.com/",
  "'unsafe-inline'",
];

const connectSrcUrls = [
  "https://api.mapbox.com/",
  "https://a.tiles.mapbox.com/",
  "https://b.tiles.mapbox.com/",
  "https://events.mapbox.com/",
];

const fontSrcUrls = ["https://fonts.gstatic.com", "data:"];

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: [],
      connectSrc: ["'self'", ...connectSrcUrls],
      scriptSrc: ["'unsafe-inline'", "'self'", ...scriptSrcUrls],
      styleSrc: ["'self'", "'unsafe-inline'", ...styleSrcUrls],
      workerSrc: ["'self'", "blob:"],
      objectSrc: [],
      imgSrc: [
        "'self'",
        "blob:",
        "data:",
        `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/`,
        "https://images.unsplash.com/",
      ],
    },
  }),
);

// Passport Authentication

app.use(passport.initialize());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Express Routes

app.use("/", users);
app.use("/campgrounds", campgrounds);
app.use("/campgrounds/:id/reviews", reviews);

// Express custom error

app.all(/(.*)/, (req, res, next) => {
  next(new ExpressError("Page not found", 404));
});

app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    err.status = 400;
    err.message = Object.values(err.errors)
      .map((el) => el.message)
      .join(", ");
  }

  if (err.name === "CastError") {
    err.status = 404;
    err.message = `Invalid ${err.path}: ${err.value}`;
  }

  const { status = 500 } = err;
  if (!err.message) err.message = "Something went wrong!";

  res.status(status).json({
    message: err.message,
    status: status,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

// Localhost

app.listen(port, () => {
  console.log(`Server running, connected to port: ${port}`);
});
