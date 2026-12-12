import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar, BookOpen } from "lucide-react";
import { fetchPublishedBlogs } from "../../services/api";

// Offline / fallback sample blogs (jab backend offline ho)
const DEFAULT_BLOGS = [
  {
    id: 1,
    slug: "how-to-verify-citations-and-dois-before-journal-submission",
    title: "How to Verify Citations & DOIs Before Journal Submission",
    excerpt:
      "Learn a fast, repeatable workflow to catch broken DOIs, mismatched author metadata, and unverified claims before peer review.",
    category: "Research Integrity",
    readingTime: "5 min read",
    publishedAt: "Dec 04, 2026",
    coverImage: "",
    coverAccent: "from-[#E6F6FA] via-[#D8F1F6] to-[#C6EAF2]",
  },
  {
    id: 2,
    slug: "ai-assisted-literature-review-without-losing-academic-rigor",
    title: "AI-Assisted Literature Reviews Without Losing Academic Rigor",
    excerpt:
      "How researchers organize hundreds of PDFs, extract verifiable insights, and keep full human control over their manuscript voice.",
    category: "AI & Writing",
    readingTime: "6 min read",
    publishedAt: "Nov 28, 2026",
    coverImage: "",
    coverAccent: "from-[#ECF8FB] via-[#DEF3F8] to-[#CBEBF3]",
  },
  {
    id: 3,
    slug: "bridging-university-labs-and-industry-rd-with-trl-tracking",
    title: "Bridging University Labs & Industry R&D Using TRL 1–9 Tracking",
    excerpt:
      "Discover how structured Technology Readiness Level milestones help academic teams and enterprises turn lab breakthroughs into market products.",
    category: "University–Industry",
    readingTime: "7 min read",
    publishedAt: "Nov 19, 2026",
    coverImage: "",
    coverAccent: "from-[#E8F7FA] via-[#D6EFF5] to-[#C4E7F0]",
  },
];

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const FallbackCover = ({ category, accent }) => (
  <div
    className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${accent} p-6 transition-transform duration-500 group-hover:scale-105`}
  >
    <div
      aria-hidden="true"
      className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#16A6B5]/15"
    />
    <div
      aria-hidden="true"
      className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-[#1689B2]/12"
    />

    <div className="relative flex flex-col items-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/90 text-[#1689B2] shadow-md">
        <BookOpen size={26} />
      </div>
      <span className="mt-3 text-xs font-bold tracking-wide text-[#1689B2]/80">
        {category}
      </span>
    </div>
  </div>
);

const LatestResearchBlogs = ({
  blogs: propBlogs = null,
  maxItems = 3, // 3 se 6 tak set kar sakte hain (e.g. maxItems={6})
  loading: propLoading = false,
}) => {
  const [apiBlogs, setApiBlogs] = useState([]);
  const [fetching, setFetching] = useState(propBlogs === null);

  useEffect(() => {
    if (propBlogs !== null) return;

    let isMounted = true;
    setFetching(true);

    fetchPublishedBlogs()
      .then((data) => {
        if (isMounted) {
          setApiBlogs(Array.isArray(data) ? data : []);
        }
      })
      .catch(() => {
        if (isMounted) {
          setApiBlogs(DEFAULT_BLOGS);
        }
      })
      .finally(() => {
        if (isMounted) setFetching(false);
      });

    return () => {
      isMounted = false;
    };
  }, [propBlogs]);

  const isLoading = propBlogs !== null ? propLoading : fetching;
  const sourceBlogs = propBlogs !== null ? propBlogs : apiBlogs;
  const visibleBlogs = sourceBlogs.slice(0, maxItems);

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Latest Research Blogs
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
              Insights, Guides &amp;{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Research Updates.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Practical articles on academic writing, citation integrity, and
              university–industry R&amp;D collaboration.
            </p>
          </div>

          {/* Desktop View All Blogs Button */}
          <Link
            to="/blogs"
            className="group hidden shrink-0 items-center gap-2 rounded-xl border border-[#1689B2]/25 bg-[#F4FAFC] px-5 py-3 text-sm font-bold text-[#1689B2] transition-all duration-200 hover:border-transparent hover:bg-gradient-to-r hover:from-[#1689B2] hover:to-[#16A6B5] hover:text-white hover:shadow-md md:inline-flex"
          >
            View All Blogs
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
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
                  <div className="h-10 w-full animate-pulse rounded-xl bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : visibleBlogs.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-[#F9FCFD] p-10 text-center">
            <p className="text-sm font-semibold text-gray-500">
              No blogs published yet. Publish your first article from the Admin
              Dashboard.
            </p>
          </div>
        ) : (
          /* Blog Cards Grid */
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleBlogs.map((blog) => {
              const displayDate =
                blog.publishedAt || formatDate(blog.createdAt);

              return (
                <article
                  key={blog._id || blog.id || blog.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5]/40 hover:shadow-xl hover:shadow-[#1689B2]/10"
                >
                  {/* Cover Image */}
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="relative block h-52 w-full overflow-hidden bg-[#F2FAFC]"
                  >
                    {blog.coverImage ? (
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <FallbackCover
                        category={blog.category}
                        accent={
                          blog.coverAccent ||
                          "from-[#E6F6FA] via-[#D8F1F6] to-[#C6EAF2]"
                        }
                      />
                    )}

                    {/* Category Badge */}
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#1689B2] shadow-xs backdrop-blur-xs">
                      {blog.category}
                    </span>
                  </Link>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Date & Reading Time */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500">
                      {displayDate && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={14} className="text-[#16A6B5]" />
                          {displayDate}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} className="text-[#16A6B5]" />
                        {blog.readingTime}
                      </span>
                    </div>

                    {/* Blog Title */}
                    <h3 className="mt-3 line-clamp-2 text-lg font-extrabold leading-snug text-[#0B1528] transition-colors group-hover:text-[#1689B2]">
                      <Link to={`/blogs/${blog.slug}`}>{blog.title}</Link>
                    </h3>

                    {/* Blog Excerpt */}
                    <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                      {blog.excerpt}
                    </p>

                    {/* Read More Button */}
                    <div className="mt-5 border-t border-gray-100 pt-4">
                      <Link
                        to={`/blogs/${blog.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#1689B2] transition-colors group-hover:text-[#16A6B5]"
                      >
                        Read More
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Mobile View All Blogs Button */}
        <div className="mt-9 text-center md:hidden">
          <Link
            to="/blogs"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1689B2]/25 bg-[#F4FAFC] px-6 py-3.5 text-sm font-bold text-[#1689B2] transition hover:bg-[#1689B2] hover:text-white sm:w-auto"
          >
            View All Blogs
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestResearchBlogs;