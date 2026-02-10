const express = require("express");
const router = express.Router({ mergeParams: true });
const reviews = require("../controllers/review");
const {
  isValidId,
  validateReview,
  isLoggedIn,
  isReviewer,
} = require("../middleware/validation");

router.post("/", isLoggedIn, validateReview, reviews.createReview);

router
  .route("/:reviewId")
  .put(isLoggedIn, isReviewer, isValidId("reviewId"), validateReview, reviews.editReview)
  .delete(isLoggedIn, isReviewer, isValidId("reviewId"), reviews.deleteReview);

module.exports = router;
