import { Link } from "react-router-dom";
import { ShieldCheck, FileText, Cookie, Mail, ArrowRight } from "lucide-react";
import Header from "../../Layouts/Header";
import Footer from "../../Layouts/Footer";

const LEGAL_PAGES = {
  privacy: {
    badge: "Privacy Policy",
    title: "Privacy Policy",
    subtitle:
      "How RescholRabbit collects, uses, and protects your workspace and inquiry information.",
    icon: ShieldCheck,
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you submit an inquiry form, create research projects, or interact with RescholRabbit, we may collect basic contact details (such as your name, email address, and organization) along with the workspace content you choose to upload or organize.",
      },
      {
        heading: "2. How We Use Information",
        body: "We use your information solely to provide, maintain, and improve our research workspace, respond to contact inquiries, support academic–industry collaboration workflows, and maintain platform security.",
      },
      {
        heading: "3. Research & Manuscript Confidentiality",
        body: "Your uploaded papers, reading notes, chapters, and unpublished manuscripts remain inside your workspace permissions. We do not sell your personal data or research drafts to third parties.",
      },
      {
        heading: "4. Contact & Data Requests",
        body: "If you have questions regarding your data or would like to update or remove inquiry records, reach out to our team at hello@rescholrabbit.com.",
      },
    ],
  },
  terms: {
    badge: "Terms of Service",
    title: "Terms of Service",
    subtitle:
      "Guidelines and responsibilities for using the RescholRabbit platform.",
    icon: FileText,
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "By accessing or using RescholRabbit, you agree to comply with these Terms of Service and all applicable academic, institutional, and legal standards.",
      },
      {
        heading: "2. Permitted Use",
        body: "RescholRabbit is designed for legitimate academic research, literature organization, manuscript writing, citation verification, university supervision, and authorized company–university R&D collaboration.",
      },
      {
        heading: "3. User Content & Academic Integrity",
        body: "You retain responsibility for the originality, accuracy, and lawful use of manuscripts, datasets, and references you manage on the platform. Verification tools assist your review process and do not replace institutional or editorial judgment.",
      },
      {
        heading: "4. Service Availability & Updates",
        body: "We continuously improve platform features and workflows. Features may be updated or refined over time to enhance reliability, security, and user experience.",
      },
    ],
  },
  cookies: {
    badge: "Cookie Policy",
    title: "Cookie Policy",
    subtitle:
      "How essential browser storage and cookies support your session on RescholRabbit.",
    icon: Cookie,
    sections: [
      {
        heading: "1. What Are Cookies & Local Storage?",
        body: "Cookies and browser storage technologies (such as sessionStorage and localStorage) store small pieces of data in your browser to keep web applications responsive and secure.",
      },
      {
        heading: "2. Essential Session Storage",
        body: "RescholRabbit uses essential session storage to maintain authenticated admin sessions and ensure smooth navigation across the workspace and public site.",
      },
      {
        heading: "3. Managing Browser Preferences",
        body: "You can clear or restrict cookies and browser storage at any time through your browser settings. Note that disabling essential storage may require signing in again to protected areas.",
      },
    ],
  },
};

const Legal = ({ type = "privacy" }) => {
  const activePage = LEGAL_PAGES[type] || LEGAL_PAGES.privacy;
  const Icon = activePage.icon;

  const tabs = [
    { key: "privacy", label: "Privacy Policy", path: "/privacy-policy" },
    { key: "terms", label: "Terms of Service", path: "/terms-of-service" },
    { key: "cookies", label: "Cookie Policy", path: "/cookie-policy" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-[#F2FAFC] via-white to-white py-14 sm:py-20">
          <div className="mx-auto max-w-[920px] px-5 text-center sm:px-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <Icon size={14} />
              {activePage.badge}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              {activePage.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
              {activePage.subtitle}
            </p>

            {/* Quick Switcher Tabs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {tabs.map((tab) => {
                const isActive = tab.key === type;
                return (
                  <Link
                    key={tab.key}
                    to={tab.path}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      isActive
                        ? "bg-gradient-to-r from-[#1689B2] to-[#16A6B5] text-white shadow-sm"
                        : "border border-gray-200 bg-white text-[#64748B] hover:border-[#16A6B5] hover:text-[#1689B2]"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Policy Content */}
        <section className="pb-20">
          <div className="mx-auto max-w-[920px] px-5 sm:px-6">
            <div className="space-y-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-sky-950/5 sm:p-10">
              {activePage.sections.map((section) => (
                <div
                  key={section.heading}
                  className="border-b border-gray-100 pb-6 last:border-b-0 last:pb-0"
                >
                  <h2 className="text-lg font-extrabold text-[#111827] sm:text-xl">
                    {section.heading}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
                    {section.body}
                  </p>
                </div>
              ))}

              {/* Contact Box */}
              <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#16A6B5]/25 bg-[#F4FAFC] p-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A6B5]/15 text-[#1689B2]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#111827]">
                      Questions about this policy?
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Reach us anytime at hello@rescholrabbit.com
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:shadow-md"
                >
                  Contact Us
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Legal;