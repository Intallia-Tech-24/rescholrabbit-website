import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  GraduationCap,
  Users,
  Rocket,
  ArrowRight,
  ArrowDown,
  Activity,
  CheckCircle2,
} from "lucide-react";

const UniversityIndustryCollaboration = () => {
  const [selectedTrl, setSelectedTrl] = useState(6);

  const workflowSteps = [
    {
      step: "01",
      title: "Company",
      tag: "Problem Brief",
      description:
        "Defines the real-world R&D challenge, technical goals, budget, and target commercialization timeline.",
      icon: Building2,
    },
    {
      step: "02",
      title: "University",
      tag: "Lab & Faculty Match",
      description:
        "Connects specialized faculty, advanced campus laboratories, and domain expertise aligned with the brief.",
      icon: GraduationCap,
    },
    {
      step: "03",
      title: "Research Team",
      tag: "Joint Execution",
      description:
        "Conducts literature reviews, lab experiments, data verification, and iterative milestone reporting.",
      icon: Users,
    },
    {
      step: "04",
      title: "Industry Solution",
      tag: "Market Impact",
      description:
        "Delivers validated prototypes, patentable IP, and production-ready solutions built for real business scale.",
      icon: Rocket,
    },
  ];

  const trlStages = [
    {
      level: 1,
      title: "Basic Principles Observed",
      phase: "Academic Discovery (TRL 1–3)",
      owner: "University Lab",
      summary: "Initial scientific principles documented and early literature benchmarked.",
    },
    {
      level: 2,
      title: "Technology Concept Formulated",
      phase: "Academic Discovery (TRL 1–3)",
      owner: "University Lab",
      summary: "Practical application areas and theoretical R&D framework defined.",
    },
    {
      level: 3,
      title: "Experimental Proof of Concept",
      phase: "Academic Discovery (TRL 1–3)",
      owner: "Research Team",
      summary: "Analytical and laboratory studies validate core hypotheses.",
    },
    {
      level: 4,
      title: "Technology Validated in Lab",
      phase: "Applied Prototyping (TRL 4–6)",
      owner: "Research Team",
      summary: "Core components integrated and tested inside controlled lab settings.",
    },
    {
      level: 5,
      title: "Validated in Relevant Environment",
      phase: "Applied Prototyping (TRL 4–6)",
      owner: "Joint University–Industry",
      summary: "Simulated industrial parameters verified against company KPIs.",
    },
    {
      level: 6,
      title: "Prototype Demonstrated",
      phase: "Applied Prototyping (TRL 4–6)",
      owner: "Joint University–Industry",
      summary: "Working prototype demonstrates performance under realistic operating conditions.",
    },
    {
      level: 7,
      title: "System Prototype in Operational Environment",
      phase: "Commercial Readiness (TRL 7–9)",
      owner: "Industry Pilot",
      summary: "Full-scale pilot tested directly within enterprise workflows.",
    },
    {
      level: 8,
      title: "System Complete & Qualified",
      phase: "Commercial Readiness (TRL 7–9)",
      owner: "Company Engineering",
      summary: "Compliance, reliability, and quality assurance benchmarks passed.",
    },
    {
      level: 9,
      title: "Proven in Real-World Deployment",
      phase: "Commercial Readiness (TRL 7–9)",
      owner: "Industry Solution",
      summary: "Solution successfully deployed at commercial scale with measurable ROI.",
    },
  ];

  const currentTrl = trlStages.find((item) => item.level === selectedTrl);

  return (
    <section className="relative overflow-hidden bg-[#F7FBFD] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            University–Industry Collaboration
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
            Connect Academic Expertise with{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Industry Problems.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Bridge real-world enterprise challenges with university research
            teams and track every breakthrough from early lab discovery to
            commercial deployment.
          </p>
        </div>

        {/* Visual Workflow: Company -> University -> Research Team -> Industry Solution */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-4 lg:gap-5">
          {workflowSteps.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === workflowSteps.length - 1;

            return (
              <div key={item.title} className="relative flex flex-col">
                <div className="group flex h-full flex-col rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16A6B5] hover:shadow-xl hover:shadow-[#1689B2]/10">
                  {/* Top Row: Icon + Step Number */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white shadow-sm">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-[#F2FAFC] px-3 py-1 text-xs font-extrabold text-[#1689B2]">
                      Step {item.step}
                    </span>
                  </div>

                  {/* Tag */}
                  <span className="mt-5 inline-block w-fit rounded-md bg-[#16A6B5]/10 px-2.5 py-1 text-[11px] font-bold text-[#1689B2]">
                    {item.tag}
                  </span>

                  {/* Title & Description */}
                  <h3 className="mt-2.5 text-lg font-extrabold text-[#0B1528] group-hover:text-[#1689B2]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {item.description}
                  </p>
                </div>

                {/* Connector Arrow (Desktop Horizontal / Mobile Vertical) */}
                {!isLast && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#16A6B5]/30 bg-white p-1.5 text-[#1689B2] shadow-sm lg:flex"
                    >
                      <ArrowRight size={15} />
                    </div>

                    <div
                      aria-hidden="true"
                      className="mx-auto my-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#16A6B5]/30 bg-white text-[#1689B2] shadow-xs lg:hidden"
                    >
                      <ArrowDown size={15} />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* TRL 1–9 Progress Tracking Highlight */}
        <div className="mt-10 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xl shadow-sky-950/5 sm:p-8">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2]">
                <Activity size={22} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B1528] sm:text-xl">
                  TRL 1–9 Progress Tracking
                </h3>
                <p className="text-xs text-[#4B5563] sm:text-sm">
                  Monitor Technology Readiness Levels from fundamental research to commercial launch.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-extrabold text-[#1689B2]">
              <CheckCircle2 size={15} />
              Active Milestone: TRL {selectedTrl}
            </span>
          </div>

          {/* 3 TRL Phase Labels */}
          <div className="mt-6 grid grid-cols-1 gap-3 text-xs font-bold sm:grid-cols-3">
            <div className="rounded-xl bg-[#F4FAFC] px-4 py-2.5 text-[#1689B2]">
              TRL 1–3 • Academic Discovery
            </div>
            <div className="rounded-xl bg-[#EAF7FA] px-4 py-2.5 text-[#1689B2]">
              TRL 4–6 • Applied Prototyping
            </div>
            <div className="rounded-xl bg-[#E0F4F8] px-4 py-2.5 text-[#0B1528]">
              TRL 7–9 • Market Deployment
            </div>
          </div>

          {/* Interactive TRL 1–9 Step Bar */}
          <div className="mt-6">
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-9">
              {trlStages.map((stage) => {
                const isCompleted = stage.level < selectedTrl;
                const isSelected = stage.level === selectedTrl;

                return (
                  <button
                    key={stage.level}
                    type="button"
                    onClick={() => setSelectedTrl(stage.level)}
                    className={`flex flex-col items-center justify-center rounded-xl border py-3 text-center transition-all duration-200 ${
                      isSelected
                        ? "border-transparent bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white shadow-md shadow-[#1689B2]/25 scale-[1.03]"
                        : isCompleted
                        ? "border-[#16A6B5]/40 bg-[#16A6B5]/12 text-[#1689B2] hover:bg-[#16A6B5]/20"
                        : "border-gray-200 bg-gray-50 text-gray-500 hover:border-[#16A6B5]/40 hover:text-[#1689B2]"
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase opacity-80">
                      TRL
                    </span>
                    <span className="text-base font-extrabold">
                      {stage.level}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Visual Progress Bar */}
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1689B2] to-[#16A6B5] transition-all duration-300"
                style={{ width: `${(selectedTrl / 9) * 100}%` }}
              />
            </div>
          </div>

          {/* Selected TRL Detail Banner */}
          {currentTrl && (
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#16A6B5]/25 bg-gradient-to-r from-[#F5FBFD] to-white p-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#1689B2] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    TRL {currentTrl.level}
                  </span>
                  <span className="text-xs font-bold text-[#16A6B5]">
                    {currentTrl.phase}
                  </span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs font-semibold text-gray-600">
                    Lead: {currentTrl.owner}
                  </span>
                </div>

                <h4 className="mt-2 text-base font-extrabold text-[#0B1528]">
                  {currentTrl.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {currentTrl.summary}
                </p>
              </div>

              <Link
                to="/companies"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-5 py-3 text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:text-sm"
              >
                Start Collaboration
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default UniversityIndustryCollaboration;