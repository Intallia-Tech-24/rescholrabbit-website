const API_BASE = import.meta.env.VITE_API_URL || "https://api-rescholrabbit.onrender.com/api";
const TOKEN_KEY = "rescholrabbit_admin_token";
const EMAIL_KEY = "rescholrabbit_admin_email";

export const getAdminToken = () => sessionStorage.getItem(TOKEN_KEY);
export const getAdminEmail = () => sessionStorage.getItem(EMAIL_KEY);
export const isAdminAuthenticated = () => Boolean(getAdminToken());

export const logoutAdmin = () => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(EMAIL_KEY);
};

const request = async (path, options = {}) => {
  const token = getAdminToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
};

// Auth
export const loginAdminApi = async (email, password) => {
  const data = await request("/admin/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  sessionStorage.setItem(TOKEN_KEY, data.token);
  sessionStorage.setItem(EMAIL_KEY, data.admin.email);
  return data;
};

// Blogs
export const fetchPublishedBlogs = () => request("/blogs");
export const fetchBlogBySlug = (slug) => request(`/blogs/${slug}`);
export const fetchAllBlogsAdmin = () => request("/blogs/admin/all");

export const saveBlogApi = (blogId, formData) => {
  if (blogId) {
    return request(`/blogs/${blogId}`, { method: "PUT", body: formData });
  }
  return request("/blogs", { method: "POST", body: formData });
};

export const deleteBlogApi = (id) =>
  request(`/blogs/${id}`, { method: "DELETE" });

// Inquiries
export const submitInquiryApi = (payload) =>
  request("/inquiries", { method: "POST", body: JSON.stringify(payload) });

export const fetchInquiriesAdmin = () => request("/inquiries");
export const toggleInquiryStatusApi = (id) =>
  request(`/inquiries/${id}/status`, { method: "PATCH" });
export const deleteInquiryApi = (id) =>
  request(`/inquiries/${id}`, { method: "DELETE" });