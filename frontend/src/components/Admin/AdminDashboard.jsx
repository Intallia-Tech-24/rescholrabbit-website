import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LogOut,
  MessageSquare,
  FileText,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  ExternalLink,
  Image as ImageIcon,
} from "lucide-react";
import {
  getAdminEmail,
  logoutAdmin,
  fetchAllBlogsAdmin,
  saveBlogApi,
  deleteBlogApi,
  fetchInquiriesAdmin,
  toggleInquiryStatusApi,
  deleteInquiryApi,
} from "../../services/api";
import logo from "../../assets/logo.png";

const EMPTY_BLOG = {
  id: null,
  title: "",
  category: "Research Integrity",
  readingTime: "5 min read",
  coverImageUrl: "",
  excerpt: "",
  content: "",
  status: "published",
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const adminEmail = getAdminEmail();

  const [activeTab, setActiveTab] = useState("inquiries");
  const [inquiries, setInquiries] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [blogForm, setBlogForm] = useState(EMPTY_BLOG);
  const [coverFile, setCoverFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loadingData, setLoadingData] = useState(true);
  const [savingBlog, setSavingBlog] = useState(false);
  const [notice, setNotice] = useState("");

  const loadData = async () => {
    setLoadingData(true);
    try {
      const [inqData, blogData] = await Promise.all([
        fetchInquiriesAdmin(),
        fetchAllBlogsAdmin(),
      ]);
      setInquiries(inqData);
      setBlogs(blogData);
    } catch (err) {
      if (err.message.toLowerCase().includes("unauthorized")) {
        logoutAdmin();
        navigate("/admin/login");
      } else {
        setNotice(err.message);
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSaveBlog = async (e) => {
    e.preventDefault();
    setSavingBlog(true);
    setNotice("");

    try {
      const fd = new FormData();
      fd.append("title", blogForm.title);
      fd.append("category", blogForm.category);
      fd.append("readingTime", blogForm.readingTime);
      fd.append("excerpt", blogForm.excerpt);
      fd.append("content", blogForm.content);
      fd.append("status", blogForm.status);
      if (coverFile) {
        fd.append("coverImage", coverFile);
      } else if (blogForm.coverImageUrl) {
        fd.append("coverImage", blogForm.coverImageUrl);
      }

      await saveBlogApi(blogForm.id, fd);
      setNotice(
        blogForm.id
          ? "Blog updated successfully."
          : "Blog published & cover image saved to Cloudinary!"
      );
      setBlogForm(EMPTY_BLOG);
      setCoverFile(null);
      setPreviewUrl("");
      await loadData();
    } catch (err) {
      setNotice(err.message);
    } finally {
      setSavingBlog(false);
    }
  };

  const handleEditBlog = (blog) => {
    setBlogForm({
      id: blog._id,
      title: blog.title,
      category: blog.category,
      readingTime: blog.readingTime,
      coverImageUrl: blog.coverImage || "",
      excerpt: blog.excerpt,
      content: blog.content,
      status: blog.status,
    });
    setCoverFile(null);
    setPreviewUrl(blog.coverImage || "");
    setActiveTab("blogs");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteBlog = async (id) => {
    await deleteBlogApi(id);
    setBlogs((prev) => prev.filter((b) => b._id !== id));
  };

  const handleToggleInquiry = async (id) => {
    const updated = await toggleInquiryStatusApi(id);
    setInquiries((prev) => prev.map((i) => (i._id === id ? updated : i)));
  };

  const handleDeleteInquiry = async (id) => {
    await deleteInquiryApi(id);
    setInquiries((prev) => prev.filter((i) => i._id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F7FBFD]">
      <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white">
        <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img src={logo} alt="RescholRabbit" className="h-9 w-auto object-contain" />
            <span className="rounded-lg bg-[#16A6B5]/10 px-2.5 py-1 text-xs font-bold text-[#1689B2]">
              Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-[#64748B] sm:inline">
              {adminEmail}
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-[#111827] hover:border-[#16A6B5]"
            >
              View Site <ExternalLink size={14} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold ${
              activeTab === "inquiries"
                ? "bg-gradient-to-r from-[#1689B2] to-[#16A6B5] text-white"
                : "border border-gray-200 bg-white text-[#111827]"
            }`}
          >
            <MessageSquare size={17} />
            Inquiries ({inquiries.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("blogs")}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold ${
              activeTab === "blogs"
                ? "bg-gradient-to-r from-[#1689B2] to-[#16A6B5] text-white"
                : "border border-gray-200 bg-white text-[#111827]"
            }`}
          >
            <FileText size={17} />
            Blogs ({blogs.length})
          </button>
        </div>

        {notice && (
          <div className="mt-5 rounded-xl border border-[#16A6B5]/30 bg-teal-50 px-4 py-3 text-xs font-bold text-[#1689B2]">
            {notice}
          </div>
        )}

        {loadingData ? (
          <div className="mt-8 rounded-2xl bg-white p-10 text-center text-sm font-semibold text-[#64748B]">
            Loading dashboard data...
          </div>
        ) : activeTab === "inquiries" ? (
          <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-[#111827]">
              Contact Inquiries
            </h2>
            {inquiries.length === 0 ? (
              <p className="mt-6 text-sm text-[#64748B]">No inquiries yet.</p>
            ) : (
              <div className="mt-5 space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq._id}
                    className="rounded-2xl border border-gray-100 bg-[#F9FCFD] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold text-[#111827]">
                            {inq.subject}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              inq.status === "New"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-[#1689B2]">
                          {inq.name} &bull; {inq.email} &bull; {inq.role}
                          {inq.organization ? ` (${inq.organization})` : ""}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#64748B]">
                          {new Date(inq.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleInquiry(inq._id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-[#111827]"
                        >
                          <CheckCircle2 size={14} />
                          {inq.status === "New" ? "Mark Reviewed" : "Mark New"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq._id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 rounded-xl border border-gray-100 bg-white p-3.5 text-sm text-[#475569]">
                      {inq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Blog Form */}
            <form
              onSubmit={handleSaveBlog}
              className="space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-xs lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#111827]">
                  {blogForm.id ? "Edit Blog" : "Create New Blog"}
                </h2>
                {blogForm.id && (
                  <button
                    type="button"
                    onClick={() => {
                      setBlogForm(EMPTY_BLOG);
                      setCoverFile(null);
                      setPreviewUrl("");
                    }}
                    className="text-xs font-bold text-[#1689B2]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={blogForm.title}
                onChange={(e) =>
                  setBlogForm((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="Blog title"
                className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-3.5 py-2.5 text-sm outline-none focus:border-[#16A6B5]"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={blogForm.category}
                  onChange={(e) =>
                    setBlogForm((p) => ({ ...p, category: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-3 py-2.5 text-sm outline-none focus:border-[#16A6B5]"
                >
                  <option>Research Integrity</option>
                  <option>AI &amp; Writing</option>
                  <option>University–Industry</option>
                  <option>Thesis &amp; PhD</option>
                  <option>Citation Guide</option>
                </select>

                <input
                  type="text"
                  required
                  value={blogForm.readingTime}
                  onChange={(e) =>
                    setBlogForm((p) => ({ ...p, readingTime: e.target.value }))
                  }
                  placeholder="5 min read"
                  className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-3.5 py-2.5 text-sm outline-none focus:border-[#16A6B5]"
                />
              </div>

              {/* Cloudinary Image Upload */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#111827]">
                  Cover Image (Uploads to Cloudinary)
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#16A6B5]/50 bg-[#F4FAFC] px-4 py-3 text-xs font-bold text-[#1689B2] hover:bg-[#EAF7FA]">
                  <ImageIcon size={16} />
                  {coverFile ? coverFile.name : "Choose Cover Image (JPG/PNG/WEBP)"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt="Cover preview"
                    className="mt-2.5 h-36 w-full rounded-xl object-cover"
                  />
                )}
              </div>

              <textarea
                rows={2}
                required
                value={blogForm.excerpt}
                onChange={(e) =>
                  setBlogForm((p) => ({ ...p, excerpt: e.target.value }))
                }
                placeholder="Short excerpt..."
                className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-3.5 py-2.5 text-sm outline-none focus:border-[#16A6B5]"
              />

              <textarea
                rows={5}
                required
                value={blogForm.content}
                onChange={(e) =>
                  setBlogForm((p) => ({ ...p, content: e.target.value }))
                }
                placeholder="Full blog content..."
                className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-3.5 py-2.5 text-sm outline-none focus:border-[#16A6B5]"
              />

              <select
                value={blogForm.status}
                onChange={(e) =>
                  setBlogForm((p) => ({ ...p, status: e.target.value }))
                }
                className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-3 py-2.5 text-sm outline-none focus:border-[#16A6B5]"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>

              <button
                type="submit"
                disabled={savingBlog}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] py-3 text-sm font-bold text-white disabled:opacity-60"
              >
                <Plus size={17} />
                {savingBlog
                  ? "Uploading & Saving..."
                  : blogForm.id
                  ? "Update Blog"
                  : "Publish Blog"}
              </button>
            </form>

            {/* Blogs List */}
            <div className="space-y-3 rounded-2xl border border-gray-100 bg-white p-6 shadow-xs lg:col-span-7">
              <h2 className="text-lg font-extrabold text-[#111827]">All Blogs</h2>
              {blogs.map((blog) => (
                <div
                  key={blog._id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-[#F9FCFD] p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {blog.coverImage && (
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="h-14 w-20 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#16A6B5]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#1689B2]">
                          {blog.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                          <Clock size={12} /> {blog.readingTime}
                        </span>
                      </div>
                      <h3 className="mt-1 truncate text-sm font-extrabold text-[#111827]">
                        {blog.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      to={`/blogs/${blog.slug}`}
                      className="rounded-lg border border-gray-200 bg-white p-2 text-[#111827]"
                    >
                      <ExternalLink size={15} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleEditBlog(blog)}
                      className="rounded-lg border border-gray-200 bg-white p-2 text-[#1689B2]"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBlog(blog._id)}
                      className="rounded-lg bg-rose-50 p-2 text-rose-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;