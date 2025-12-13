const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    body: String,
    category: {
      type: String,
      enum: ['technology', 'personal', 'tutorials'],
      default: 'personal'
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
