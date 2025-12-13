const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: String,
    body: String,
    category: {
      type: String,
      enum: ['technology', 'personal', 'tutorials'],
      default: 'personal'
    },
    image: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
