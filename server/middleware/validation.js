const mongoose = require("mongoose");
const Campground = require("../models/campground");
const Review = require("../models/review");
const { campgroundSchema, reviewSchema } = require("../schemas/schemas");
const jwt = require("jsonwebtoken");
const ExpressError = require("../utils/error_handler/ExpressError");

module.exports.isLoggedIn = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token " });
  }
};

module.exports.restoreUser = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    next();
  }
};

module.exports.isValidId = (paramName = "id") => {
  return (req, res, next) => {
    const idToValidate = req.params[paramName];

    if (!mongoose.Types.ObjectId.isValid(idToValidate)) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${paramName} format`,
      });
    }
    next();
  };
};

module.exports.validateCampground = (req, res, next) => {
  const { error } = campgroundSchema.validate(req.body);
  if (error) {
    const message = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(message, 400);
  } else {
    next();
  }
};

module.exports.validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const msg = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(msg, 400);
  } else {
    next();
  }
};

module.exports.validateUser = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body);

    if (error) {
      const msg = error.details.map((el) => el.message).join(", ");
      return res.status(400).json({ message: msg });
    }

    req.body = value;
    next();
  };
};

module.exports.isAuthor = async (req, res, next) => {
  const { id } = req.params;
  const campground = await Campground.findById(id);
  if (!campground.author.equals(req.user.id)) {
    throw new ExpressError("You are not allowed to do that!", 403);
  }
  next();
};

module.exports.isReviewer = async (req, res, next) => {
  const { id, reviewId } = req.params;
  const review = await Review.findById(reviewId);
  console.log(review.author, req.user.id);
  if (!review) throw new ExpressError("Review not found", 404);
  if (!review.author.equals(req.user.id)) {
    throw new ExpressError("Only allowed users can do that!", 403);
  }
  next();
};
