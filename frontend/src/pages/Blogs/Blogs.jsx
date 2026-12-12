import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";
import Header from "../../Layouts/Header";
import Footer from "../../Layouts/Footer";
import { fetchPublishedBlogs } from "../../services/api";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let isMounted = true;

    const loadBlogs = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchPublishedBlogs();
        if (isMounted) setBlogs(Array.isArray(data) ? data : []);
      } catch (err) {
        if (isMounted) setError(err.message || "Unable to load blogs.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadBlogs();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    "All",
    ...new Set(blogs.map((b) => b.category).filter(Boolean)),
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" || blog.category === activeCategory;
    const query = search.toLowerCase();
    const matchesSearch =
      blog.title?.toLowerCase().includes(query) ||
      blog.excerpt?.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <Header />
      <main className="bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-b from-[#F2FAFC] to-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-5 text-center sm:px-6 lg:px-8">
            <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              RescholRabbit Blogs
            </span>

            <h1 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-5xl">
              Research Insights &amp;{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Practical Guides.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#64748B] sm:text-base">
              Explore articles on academic writing, citation verification, and
              university–industry collaboration.
            </p>

            {/* Search & Categories */}
            <div className="mx-auto mt-8 max-w-xl">
              <div className="relative">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search research articles..."
                  className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none shadow-xs focus:border-[#16A6B5]"
                />
              </div>

              {categories.length > 1 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                        activeCategory === cat
                          ? "bg-[#1689B2] text-white"
                          : "border border-gray-200 bg-white text-[#64748B] hover:border-[#16A6B5] hover:text-[#1689B2]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="pb-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            {loading ? (
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                  >
                    <div className="h-52 w-full animate-pulse bg-gray-100" />
                    <div className="space-y-3 p-6">
                      <div className="h-3 w-28 animate-pulse rounded bg-gray-100" />
                      <div className="h-5 w-full animate-pulse rounded bg-gray-100" />
                      <div className="h-4 w-5/6 animate-pulse rounded bg-gray-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center text-sm font-semibold text-rose-600">
                {error}
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-[#F9FCFD] p-12 text-center">
                <p className="text-sm font-semibold text-[#64748B]">
                  No published blog posts found.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {filteredBlogs.map((blog) => (
                  <article
                    key={blog._id || blog.slug}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5]/40 hover:shadow-xl"
                  >
                    <Link
                      to={`/blogs/${blog.slug}`}
                      className="relative block h-52 overflow-hidden bg-gradient-to-br from-[#E6F6FA] to-[#D4EFF5]"
                    >
                      {blog.coverImage ? (
                        <img
                          src={blog.coverImage}
                          alt={blog.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-[#1689B2]">
                          <BookOpen size={28} />
                          <span className="mt-2 text-xs font-bold">
                            {blog.category}
                          </span>
                        </div>
                      )}

                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#1689B2]">
                        {blog.category}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-4 text-xs text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={14} className="text-[#16A6B5]" />
                          {blog.publishedAt || formatDate(blog.createdAt)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={14} className="text-[#16A6B5]" />
                          {blog.readingTime}
                        </span>
                      </div>

                      <h2 className="mt-3 line-clamp-2 text-lg font-extrabold text-[#111827] group-hover:text-[#1689B2]">
                        <Link to={`/blogs/${blog.slug}`}>{blog.title}</Link>
                      </h2>

                      <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#64748B]">
                        {blog.excerpt}
                      </p>

                      <div className="mt-5 border-t border-gray-100 pt-4">
                        <Link
                          to={`/blogs/${blog.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#1689B2] group-hover:text-[#16A6B5]"
                        >
                          Read More
                          <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blogs;