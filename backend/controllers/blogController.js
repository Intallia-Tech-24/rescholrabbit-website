const Blog = require("../models/Blog");
const {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} = require("../config/cloudinary");

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

// Public: GET /api/blogs
const getPublishedBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ status: "published" }).sort({
      createdAt: -1,
    });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs" });
  }
};

// Public: GET /api/blogs/:slug
const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog" });
  }
};

// Admin: GET /api/blogs/admin/all
const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch admin blogs" });
  }
};

// Admin: POST /api/blogs
const createBlog = async (req, res) => {
  try {
    const { title, excerpt, content, category, readingTime, status, coverImage } =
      req.body;

    if (!title || !excerpt || !content) {
      return res
        .status(400)
        .json({ message: "Title, excerpt, and content are required" });
    }

    let baseSlug = slugify(title) || `blog-${Date.now()}`;
    const existing = await Blog.findOne({ slug: baseSlug });
    if (existing) {
      baseSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }

    let imageUrl = coverImage || "";
    let imagePublicId = "";

    if (req.file) {
      const uploaded = await uploadBufferToCloudinary(req.file.buffer);
      imageUrl = uploaded.url;
      imagePublicId = uploaded.publicId;
    }

    const blog = await Blog.create({
      title: title.trim(),
      slug: baseSlug,
      excerpt: excerpt.trim(),
      content,
      category: category || "Research Integrity",
      readingTime: readingTime || "5 min read",
      coverImage: imageUrl,
      coverImagePublicId: imagePublicId,
      status: status || "published",
    });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to create blog" });
  }
};

// Admin: PUT /api/blogs/:id
const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const { title, excerpt, content, category, readingTime, status, coverImage } =
      req.body;

    if (req.file) {
      await deleteFromCloudinary(blog.coverImagePublicId);
      const uploaded = await uploadBufferToCloudinary(req.file.buffer);
      blog.coverImage = uploaded.url;
      blog.coverImagePublicId = uploaded.publicId;
    } else if (typeof coverImage === "string" && coverImage !== blog.coverImage) {
      blog.coverImage = coverImage;
    }

    if (title) blog.title = title.trim();
    if (excerpt) blog.excerpt = excerpt.trim();
    if (content) blog.content = content;
    if (category) blog.category = category;
    if (readingTime) blog.readingTime = readingTime;
    if (status) blog.status = status;

    const updated = await blog.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update blog" });
  }
};

// Admin: DELETE /api/blogs/:id
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    await deleteFromCloudinary(blog.coverImagePublicId);
    await blog.deleteOne();

    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete blog" });
  }
};

module.exports = {
  getPublishedBlogs,
  getBlogBySlug,
  getAllBlogsAdmin,
  createBlog,
  updateBlog,
  deleteBlog,
};