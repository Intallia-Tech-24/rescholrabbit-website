import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, ArrowRight } from "lucide-react";
import { loginAdminApi } from "../../services/api";
import logo from "../../assets/logo.png";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginAdminApi(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F2FAFC] via-white to-[#E5F6F9] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-7 shadow-2xl shadow-sky-950/10 sm:p-9">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center justify-center">
            <img src={logo} alt="RescholRabbit" className="h-11 w-auto object-contain" />
          </Link>
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#16A6B5]/10 px-3.5 py-1 text-xs font-bold text-[#1689B2]">
            <ShieldCheck size={14} />
            Admin Portal
          </div>
          <h1 className="mt-3 text-2xl font-extrabold text-[#111827]">
            Sign in to Dashboard
          </h1>
          <p className="mt-1.5 text-xs text-[#64748B] sm:text-sm">
            Manage inquiries and publish blogs with Cloudinary covers.
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#111827]">
              Admin Gmail
            </label>
            <div className="relative">
              <Mail
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourgmail@gmail.com"
                className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#16A6B5] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#111827]">
              Password
            </label>
            <div className="relative">
              <Lock
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] py-3 pl-10 pr-11 text-sm outline-none focus:border-[#16A6B5] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1689B2]"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] py-3.5 text-sm font-bold text-white shadow-md transition hover:shadow-lg disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login to Admin Dashboard"}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </main>
  );
};

export default AdminLogin;