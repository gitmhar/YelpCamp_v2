const Campground = require("../models/campground");
const Review = require("../models/review");
const ExpressError = require("../utils/error_handler/ExpressError");

module.exports.createReview = async (req, res) => {
  const { id } = req.params;
  const campground = await Campground.findById(id);
  if (!campground) {
    throw new ExpressError("Campground not found", 404);
  }
  const review = new Review(req.body.review);
  review.author = req.user.id;
  campground.reviews.push(review);
  await review.save();
  await campground.save();
  res.status(201).json(review);
};

module.exports.editReview = async (req, res) => {
  const { reviewId } = req.params;
  const review = await Review.findByIdAndUpdate(
    reviewId,
    { ...req.body.review },
    { new: true, runValidators: true },
  );
  if (!review) {
    throw new ExpressError("Review not found", 404);
  }
  res.json(review);
};

module.exports.deleteReview = async (req, res) => {
  const { id, reviewId } = req.params;
  await Campground.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  res.json({ message: "Review successfully deleted!" });
};
