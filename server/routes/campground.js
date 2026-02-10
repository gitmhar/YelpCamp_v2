const express = require("express");
const router = express.Router();
const campgrounds = require("../controllers/campgrounds");
const {
  isLoggedIn,
  isAuthor,
  validateCampground,
  isValidId,
} = require("../middleware/validation");
const multer = require("multer");
const { storage } = require("../config/cloudinary");
const upload = multer({ storage });

router
  .route("/")
  .get(campgrounds.index)
  .post(
    isLoggedIn,
    upload.array("images"),
    validateCampground,
    campgrounds.createCampground,
  );

router
  .route("/:id")
  .get(isValidId(), campgrounds.showCamp)
  .put(
    isLoggedIn,
    isAuthor,
    isValidId(),
    upload.array("images"),
    validateCampground,
    campgrounds.updateCampground,
  )
  .delete(isLoggedIn, isAuthor, isValidId(), campgrounds.deleteCampground);

module.exports = router;
