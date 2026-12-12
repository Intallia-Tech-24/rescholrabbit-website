import {
  FolderKanban,
  PenTool,
  FileCheck2,
  Network,
  ArrowRight,
  ArrowDown,
} from "lucide-react";

const HowWeWork = () => {
  const steps = [
    {
      number: "01",
      title: "Organize Research",
      description:
        "Structure projects, literature libraries, notes, and source materials inside one centralized workspace.",
      icon: FolderKanban,
    },
    {
      number: "02",
      title: "Develop & Write",
      description:
        "Draft chapters and manuscripts cleanly with guided structure and AI-assisted research support.",
      icon: PenTool,
    },
    {
      number: "03",
      title: "Verify & Review",
      description:
        "Check writing quality, verify citations and DOIs, and streamline supervisor or peer review feedback.",
      icon: FileCheck2,
    },
    {
      number: "04",
      title: "Connect & Collaborate",
      description:
        "Bridge academic expertise with real-world industry problems and follow collaborative research outcomes.",
      icon: Network,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            How We Work
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            From Research Ideas to{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Real-World Impact.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
            A clear four-step workflow designed to move research from early
            discovery to verified, impactful results.
          </p>
        </div>

        {/* Horizontal 4-Step Workflow */}
        <div className="relative mt-14 grid grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-6">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-14 hidden h-0.5 bg-gradient-to-r from-[#1689B2]/20 via-[#16A6B5]/50 to-[#1689B2]/20 lg:block"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.number} className="relative flex flex-col">
                <div className="group relative flex h-full flex-col rounded-2xl border border-gray-100 bg-[#F9FCFD] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5] hover:bg-white hover:shadow-xl hover:shadow-[#1689B2]/10">
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon size={22} />
                    </div>

                    <span className="text-2xl font-extrabold tracking-tight text-[#16A6B5]/35 transition-colors group-hover:text-[#1689B2]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-[#111827] group-hover:text-[#1689B2]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {step.description}
                  </p>
                </div>

                {/* Directional Connectors */}
                {!isLast && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-4 top-14 z-20 hidden -translate-y-1/2 rounded-full border border-[#16A6B5]/30 bg-white p-1.5 text-[#1689B2] shadow-xs lg:flex"
                    >
                      <ArrowRight size={14} />
                    </div>

                    <div
                      aria-hidden="true"
                      className="mx-auto my-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#16A6B5]/30 bg-white text-[#1689B2] shadow-xs lg:hidden"
                    >
                      <ArrowDown size={14} />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;