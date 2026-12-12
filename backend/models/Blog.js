const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: { type: String, default: "Research Integrity", trim: true },
    readingTime: { type: String, default: "5 min read", trim: true },
    coverImage: { type: String, default: "" },
    coverImagePublicId: { type: String, default: "" },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);