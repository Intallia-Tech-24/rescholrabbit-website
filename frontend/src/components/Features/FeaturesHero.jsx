import {
  ArrowRight,
  ArrowDown,
  BookOpen,
  PenTool,
  ShieldCheck,
  Network,
  Sparkles,
  FileDown,
  Layers,
} from "lucide-react";

const FeaturesHero = () => {
  const corePillars = [
    {
      title: "Literature Organization",
      desc: "Manage papers, notes, and source libraries in one place.",
      icon: BookOpen,
    },
    {
      title: "Manuscript Writing",
      desc: "Structure chapters and draft with AI-assisted support.",
      icon: PenTool,
    },
    {
      title: "Reference Verification",
      desc: "Check citations, DOIs, and writing integrity cleanly.",
      icon: ShieldCheck,
    },
    {
      title: "Industry Collaboration",
      desc: "Connect academic teams with real-world R&D challenges.",
      icon: Network,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F6FBFD] to-[#EAF7FA] py-16 sm:py-20 lg:py-24">
      {/* Decorative Soft Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-[#16A6B5]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[360px] w-[360px] rounded-full bg-[#1689B2]/10 blur-3xl"
      />

      {/* Bottom Organic Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-16 w-full sm:h-24"
      >
        <path
          fill="#FFFFFF"
          fillOpacity="0.75"
          d="M0,72 C320,120 640,24 960,72 C1200,108 1340,68 1440,54 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Headline + Intro + CTAs */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <Sparkles size={14} />
              Platform Features
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight text-[#111827] sm:text-4xl lg:text-[48px]">
              Everything You Need to Make{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Research Work Better.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#64748B] lg:mx-0">
              A connected research workspace to organize literature, develop
              manuscripts, verify references, and bring academic research closer
              to real-world impact.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#features-list"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#1689B2]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
              >
                Explore Features
                <ArrowDown
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="https://app.rescolrabbit.com"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1689B2]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#1689B2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16A6B5] hover:bg-[#F4FAFC] sm:w-auto"
              >
                Get Started
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Connected Capabilities Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#16A6B5]/20 bg-white/90 p-5 shadow-2xl shadow-sky-950/8 backdrop-blur-sm sm:p-7">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
                    <Layers size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#111827]">
                      RescholRabbit Workspace
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Unified tools from discovery to impact
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-[11px] font-bold text-[#1689B2]">
                  All-in-One Suite
                </span>
              </div>

              {/* 2x2 Feature Summary Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {corePillars.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="group rounded-2xl border border-gray-100 bg-[#F9FCFD] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16A6B5]/40 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2] transition-colors group-hover:bg-[#1689B2] group-hover:text-white">
                        <Icon size={19} />
                      </div>
                      <h2 className="mt-3 text-sm font-extrabold text-[#111827]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Capability Strip */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#16A6B5]/20 bg-[#F2FAFC] px-4 py-3 text-xs font-semibold text-[#111827]">
                <span className="inline-flex items-center gap-2">
                  <FileDown size={15} className="text-[#1689B2]" />
                  DOCX &amp; PDF Manuscript Export
                </span>
                <span className="text-[#1689B2]">TRL 1–9 Collaboration</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesHero;