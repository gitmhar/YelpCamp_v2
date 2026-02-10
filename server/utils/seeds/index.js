const mongoose = require("mongoose");
const cities = require("./cities");
const { places, descriptors } = require("./seedHelpers");
const Campground = require("../../models/campground");
const Review = require("../../models/review");

// Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/yelp-camp");

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error"));
db.once("open", () => {
  console.log("Database connected!");
});

const sample = (array) => array[Math.floor(Math.random() * array.length)];

const seeds = async () => {
  await Campground.deleteMany({});
  await Review.deleteMany({});

  for (let i = 0; i < 15; i++) {
    const random = Math.floor(Math.random() * 1000);
    const price = Math.floor(Math.random() * 30) + 10;
    const camp = new Campground({
      author: "6978c880670c2a9624ddcc78",
      location: `${cities[random].city}, ${cities[random].state}`,
      title: `${sample(descriptors)} ${sample(places)}`,
      geometry: {
        type: "Point",
        coordinates: [cities[random].longitude, cities[random].latitude],
      },
      images: [
        {
          url: "https://res.cloudinary.com/do4ptsbgu/image/upload/v1770368663/YelpCamp/tbqhmgjl2xtzlxyaapm9.jpg",
          filename: "YelpCamp/tbqhmgjl2xtzlxyaapm9",
        },
        {
          url: "https://res.cloudinary.com/do4ptsbgu/image/upload/v1770369931/YelpCamp/gm0iokhrgunwgxyowmfp.jpg",
          filename: "YelpCamp/gm0iokhrgunwgxyowmfp",
        },
      ],
      description:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      price,
    });
    await camp.save();
  }
};

seeds().then(() => {
  mongoose.connection.close();
});
