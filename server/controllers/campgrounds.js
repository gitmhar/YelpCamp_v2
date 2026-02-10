const Campground = require("../models/campground");
const { cloudinary } = require("../config/cloudinary");
const mapboxToken = process.env.MAPBOX_TOKEN;
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocoder = mbxGeocoding({ accessToken: mapboxToken });
const ExpressError = require("../utils/error_handler/ExpressError");

module.exports.index = async (req, res) => {
  const campgrounds = await Campground.find({}).populate("author");
  if (!campgrounds) {
    throw new ExpressError("Failed to fetch campgrounds", 500);
  }
  res.json(campgrounds);
};

module.exports.showCamp = async (req, res) => {
  const campground = await Campground.findById(req.params.id)
    .populate("author")
    .populate({ path: "reviews", populate: { path: "author" } });
  if (!campground) {
    throw new ExpressError("Campground not found", 404);
  }
  res.json(campground);
};

module.exports.createCampground = async (req, res) => {
  const geoData = await geocoder
    .forwardGeocode({
      query: req.body.campground.location,
      limit: 1,
    })
    .send();
  const campground = new Campground(req.body.campground);
  campground.geometry = geoData.body.features[0].geometry;
  campground.images = req.files.map((file) => ({
    url: file.path,
    filename: file.filename,
  }));
  campground.author = req.user.id;
  if (!campground) {
    throw new ExpressError(
      "Can't create campground, please try again later!",
      400,
    );
  }
  await campground.save();
  res.json(campground);
};

module.exports.updateCampground = async (req, res) => {
  const { id } = req.params;
  const campground = await Campground.findByIdAndUpdate(
    id,
    { ...req.body.campground },
    { new: true, runValidators: true },
  );
  const img = req.files.map((file) => ({
    url: file.path,
    filename: file.filename,
  }));
  campground.images.push(...img);
  await campground.save();
  if (req.body.deleteImages) {
    for (let filename of req.body.deleteImages) {
      await cloudinary.uploader.destroy(filename);
    }
    await campground.updateOne({
      $pull: { images: { filename: { $in: req.body.deleteImages } } },
    });
  }
  if (!campground) {
    throw new ExpressError(
      "Cannot update campground, are you sure this campground exist?",
      404,
    );
  }
  res.json(campground);
};

module.exports.deleteCampground = async (req, res) => {
  const { id } = req.params;
  const campground = await Campground.findByIdAndDelete(id);
  if (!campground) {
    throw new ExpressError(
      "Cannot delete campground. Something went wrong!",
      404,
    );
  }
  res.json({ message: "Campground deleted successfully!" });
};
