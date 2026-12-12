import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Header from "../../Layouts/Header";
import Footer from "../../Layouts/Footer";
import { fetchBlogBySlug } from "../../services/api";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadBlog = async () => {
      setLoading(true);
      try {
        const data = await fetchBlogBySlug(slug);
        if (isMounted) setBlog(data);
      } catch {
        if (isMounted) setBlog(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadBlog();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  return (
    <div>
      <Header />
      <main className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[820px] px-5 sm:px-6">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1689B2] hover:text-[#16A6B5]"
          >
            <ArrowLeft size={16} />
            Back to All Blogs
          </Link>

          {loading ? (
            <div className="mt-8 space-y-4">
              <div className="h-6 w-28 animate-pulse rounded-full bg-gray-100" />
              <div className="h-10 w-3/4 animate-pulse rounded bg-gray-100" />
              <div className="h-72 w-full animate-pulse rounded-3xl bg-gray-100" />
            </div>
          ) : !blog ? (
            <div className="mt-10 rounded-2xl border border-gray-100 bg-[#F9FCFD] p-10 text-center">
              <h1 className="text-2xl font-extrabold text-[#111827]">
                Blog Post Not Found
              </h1>
              <p className="mt-2 text-sm text-[#64748B]">
                This article may have been removed or the URL is incorrect.
              </p>
            </div>
          ) : (
            <article className="mt-6">
              <span className="inline-flex rounded-full bg-[#16A6B5]/10 px-3.5 py-1 text-xs font-bold text-[#1689B2]">
                {blog.category}
              </span>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#111827] sm:text-4xl">
                {blog.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#16A6B5]" />
                  {blog.publishedAt || formatDate(blog.createdAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#16A6B5]" />
                  {blog.readingTime}
                </span>
              </div>

              {blog.coverImage && (
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="mt-8 h-72 w-full rounded-3xl object-cover shadow-md sm:h-96"
                />
              )}

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#334155]">
                {(blog.content || blog.excerpt)
                  .split("\n")
                  .filter(Boolean)
                  .map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
              </div>
            </article>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogDetails;