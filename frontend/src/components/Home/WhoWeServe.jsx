import { Link } from "react-router-dom";
import { ArrowRight, Microscope, GraduationCap, Building2 } from "lucide-react";

// Optional: Agar aapke paas apni images hain toh yahan import karke `image` field mein pass karein:
// import researcherImg from "../assets/researchers.png";
// import universityImg from "../assets/universities.png";
// import companyImg from "../assets/companies.png";

const ResearchersIllustration = () => (
  <svg
    viewBox="0 0 360 200"
    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="280" cy="45" r="55" fill="#16A6B5" fillOpacity="0.10" />
    <circle cx="70" cy="170" r="60" fill="#1689B2" fillOpacity="0.10" />
    {/* Document Card */}
    <rect x="92" y="34" width="150" height="132" rx="14" fill="#FFFFFF" stroke="#CBEAF0" strokeWidth="2" />
    <rect x="112" y="54" width="70" height="10" rx="5" fill="#1689B2" />
    <rect x="112" y="74" width="110" height="7" rx="3.5" fill="#CBD5E1" />
    <rect x="112" y="88" width="96" height="7" rx="3.5" fill="#E2E8F0" />
    <rect x="112" y="102" width="104" height="7" rx="3.5" fill="#E2E8F0" />
    {/* Mini Chart */}
    <rect x="112" y="124" width="14" height="24" rx="4" fill="#A5E3EB" />
    <rect x="132" y="116" width="14" height="32" rx="4" fill="#16A6B5" />
    <rect x="152" y="120" width="14" height="28" rx="4" fill="#1689B2" />
    {/* Verification Magnifier Badge */}
    <circle cx="242" cy="126" r="30" fill="#FFFFFF" stroke="#16A6B5" strokeWidth="3" />
    <path d="M231 126L238 133L254 117" stroke="#1689B2" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="264" y1="148" x2="282" y2="166" stroke="#1689B2" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const UniversitiesIllustration = () => (
  <svg
    viewBox="0 0 360 200"
    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="85" cy="50" r="55" fill="#16A6B5" fillOpacity="0.10" />
    <circle cx="275" cy="160" r="65" fill="#1689B2" fillOpacity="0.10" />
    {/* Campus Building */}
    <path d="M180 34L274 74H86L180 34Z" fill="#1689B2" />
    <rect x="96" y="74" width="168" height="12" rx="3" fill="#16A6B5" />
    <rect x="108" y="86" width="18" height="62" rx="3" fill="#FFFFFF" stroke="#CBEAF0" strokeWidth="2" />
    <rect x="145" y="86" width="18" height="62" rx="3" fill="#FFFFFF" stroke="#CBEAF0" strokeWidth="2" />
    <rect x="197" y="86" width="18" height="62" rx="3" fill="#FFFFFF" stroke="#CBEAF0" strokeWidth="2" />
    <rect x="234" y="86" width="18" height="62" rx="3" fill="#FFFFFF" stroke="#CBEAF0" strokeWidth="2" />
    <rect x="86" y="148" width="188" height="16" rx="6" fill="#0B1528" fillOpacity="0.88" />
    {/* Floating Lab Pill */}
    <rect x="224" y="34" width="76" height="28" rx="14" fill="#FFFFFF" stroke="#CBEAF0" strokeWidth="2" />
    <circle cx="242" cy="48" r="5" fill="#16A6B5" />
    <rect x="253" y="45" width="34" height="6" rx="3" fill="#94A3B8" />
  </svg>
);

const CompaniesIllustration = () => (
  <svg
    viewBox="0 0 360 200"
    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="275" cy="52" r="60" fill="#16A6B5" fillOpacity="0.10" />
    <circle cx="75" cy="155" r="55" fill="#1689B2" fillOpacity="0.10" />
    {/* Enterprise Towers */}
    <rect x="94" y="54" width="78" height="110" rx="10" fill="#FFFFFF" stroke="#CBEAF0" strokeWidth="2" />
    <rect x="110" y="72" width="18" height="14" rx="3" fill="#BCE9F0" />
    <rect x="138" y="72" width="18" height="14" rx="3" fill="#BCE9F0" />
    <rect x="110" y="96" width="18" height="14" rx="3" fill="#16A6B5" fillOpacity="0.4" />
    <rect x="138" y="96" width="18" height="14" rx="3" fill="#BCE9F0" />
    <rect x="110" y="120" width="18" height="14" rx="3" fill="#BCE9F0" />
    <rect x="138" y="120" width="18" height="14" rx="3" fill="#1689B2" fillOpacity="0.5" />
    {/* Analytics Card Overlay */}
    <rect x="156" y="42" width="122" height="106" rx="14" fill="#FFFFFF" stroke="#16A6B5" strokeWidth="2" />
    <rect x="174" y="60" width="54" height="8" rx="4" fill="#0B1528" />
    <path
      d="M174 120L198 100L220 108L256 76"
      stroke="#16A6B5"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="256" cy="76" r="5" fill="#1689B2" />
    <rect x="174" y="130" width="84" height="6" rx="3" fill="#E2E8F0" />
  </svg>
);

const WhoWeServe = () => {
  const audienceCards = [
    {
      title: "Individual Researchers",
      badge: "For Individuals",
      description:
        "Draft manuscripts faster, organize references effortlessly, and verify every citation with AI-powered precision in one clean workspace.",
      path: "/researchers",
      icon: Microscope,
      image: null, // Yahan apni image path/import pass kar sakte hain
      Illustration: ResearchersIllustration,
    },
    {
      title: "Universities",
      badge: "For Academia",
      description:
        "Empower faculty, PhD scholars, and research labs with collaborative writing tools, citation integrity checks, and campus-wide analytics.",
      path: "/universities",
      icon: GraduationCap,
      image: null,
      Illustration: UniversitiesIllustration,
    },
    {
      title: "Companies",
      badge: "For Enterprise R&D",
      description:
        "Turn scientific breakthroughs into market-ready products with secure R&D workspaces, literature intelligence, and team-wide verification.",
      path: "/companies",
      icon: Building2,
      image: null,
      Illustration: CompaniesIllustration,
    },
  ];

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            Who We Serve
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
            Built for Every{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Research Journey
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Whether you are publishing solo, leading university labs, or scaling
            enterprise R&amp;D, RescholRabbit adapts to how you work.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {audienceCards.map((card) => {
            const Icon = card.icon;
            const Illustration = card.Illustration;

            return (
              <article
                key={card.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5]/40 hover:shadow-xl hover:shadow-[#1689B2]/10"
              >
                {/* Card Image / Illustration Area */}
                <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#F2FAFC] via-[#E5F6F9] to-[#D8F1F6]">
                  {card.image ? (
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <Illustration />
                  )}

                  {/* Top Badge */}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#1689B2] shadow-xs backdrop-blur-xs">
                    <Icon size={14} />
                    {card.badge}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold text-[#0B1528] transition-colors duration-200 group-hover:text-[#1689B2]">
                    {card.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {card.description}
                  </p>

                  {/* Learn More Button */}
                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <Link
                      to={card.path}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1689B2]/25 bg-[#F4FAFC] px-5 py-3 text-sm font-bold text-[#1689B2] transition-all duration-200 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-[#1689B2] group-hover:to-[#16A6B5] group-hover:text-white group-hover:shadow-md"
                    >
                      Learn More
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
      </div>
    </section>
  );
};

export default WhoWeServe;