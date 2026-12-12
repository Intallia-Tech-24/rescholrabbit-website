import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { submitInquiryApi } from "../../services/api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Individual Researcher",
    organization: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setError("");

    try {
      await submitInquiryApi(formData);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        role: "Individual Researcher",
        organization: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(err.message || "Failed to send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#F2FAFC] via-white to-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            Contact Us
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
            Let&apos;s Connect &amp;{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Collaborate.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            Have questions about individual research workspaces, university
            onboarding, or company R&amp;D partnerships? Send us an inquiry and
            our team will respond promptly.
          </p>
        </div>
      </section>

      {/* Contact Info + Map + Inquiry Form */}
      <section className="pb-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Info Cards & Embedded Google Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-[#F9FCFD] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
                    Email Us
                  </p>
                  <a
                    href="mailto:hello@rescholrabbit.com"
                    className="mt-1 block text-sm font-extrabold text-[#111827] hover:text-[#1689B2]"
                  >
                    hello@rescholrabbit.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-[#F9FCFD] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
                    Call Us
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="mt-1 block text-sm font-extrabold text-[#111827] hover:text-[#1689B2]"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-[#F9FCFD] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-[#111827]">
                    New Delhi, India
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm">
              <iframe
                title="RescholRabbit Location Map"
                src="https://maps.google.com/maps?q=New%20Delhi,India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-sky-950/5 sm:p-9">
              <h2 className="text-2xl font-extrabold text-[#111827]">
                Send an Inquiry
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Share your details below and our team will reach out shortly.
              </p>

              {submitted && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                  <CheckCircle2 size={18} className="shrink-0" />
                  Thank you! Your inquiry has been submitted successfully.
                </div>
              )}

              {error && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600">
                  <AlertCircle size={18} className="shrink-0" />
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#111827]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Dr. Aarav Sharma"
                      className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-4 py-3 text-sm outline-none transition focus:border-[#16A6B5] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#111827]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="name@university.edu"
                      className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-4 py-3 text-sm outline-none transition focus:border-[#16A6B5] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#111827]">
                      I am a
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, role: e.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-4 py-3 text-sm outline-none transition focus:border-[#16A6B5] focus:bg-white"
                    >
                      <option>Individual Researcher</option>
                      <option>University / Faculty</option>
                      <option>Company / R&amp;D Team</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#111827]">
                      University / Company (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          organization: e.target.value,
                        }))
                      }
                      placeholder="Organization name"
                      className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-4 py-3 text-sm outline-none transition focus:border-[#16A6B5] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#111827]">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, subject: e.target.value }))
                    }
                    placeholder="University onboarding / R&D partnership / Demo"
                    className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-4 py-3 text-sm outline-none transition focus:border-[#16A6B5] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#111827]">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us about your research goals or inquiry..."
                    className="w-full rounded-xl border border-gray-200 bg-[#F9FCFD] px-4 py-3 text-sm outline-none transition focus:border-[#16A6B5] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 sm:w-auto"
                >
                  <Send size={16} />
                  {submitting ? "Submitting..." : "Submit Inquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;