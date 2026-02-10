const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ReviewSchema = Schema(
  {
    body: String,
    rating: Number,
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Review", ReviewSchema);
