const express = require("express");
const protectAdmin = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  getPublishedBlogs,
  getBlogBySlug,
  getAllBlogsAdmin,
  createBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");

const router = express.Router();

// Admin routes BEFORE /:slug
router.get("/admin/all", protectAdmin, getAllBlogsAdmin);
router.post("/", protectAdmin, upload.single("coverImage"), createBlog);
router.put("/:id", protectAdmin, upload.single("coverImage"), updateBlog);
router.delete("/:id", protectAdmin, deleteBlog);

// Public routes
router.get("/", getPublishedBlogs);
router.get("/:slug", getBlogBySlug);

module.exports = router;