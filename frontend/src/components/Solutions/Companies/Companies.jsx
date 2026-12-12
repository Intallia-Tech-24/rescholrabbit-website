import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Target,
  Users,
  Activity,
  ShieldCheck,
  BookOpen,
  FileDown,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Layers,
  Rocket,
  ChevronDown,
  Briefcase,
  Microscope,
} from "lucide-react";

const Companies = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const challenges = [
    {
      title: "Costly & Slow R&D Setup",
      description:
        "Building specialized domain labs and deep research expertise in-house takes significant time and resources.",
      icon: Layers,
    },
    {
      title: "Fragmented Academic Access",
      description:
        "Finding the right university researchers and laboratories for practical business problems often lacks a clear channel.",
      icon: AlertCircle,
    },
    {
      title: "Unclear Readiness Visibility",
      description:
        "Without structured milestones, tracking how an academic prototype matures toward industrial deployment is difficult.",
      icon: Activity,
    },
    {
      title: "Scattered Technical Evidence",
      description:
        "R&D teams need vetted studies, verified DOIs, and structured reports rather than unorganized PDFs.",
      icon: BookOpen,
    },
  ];

  const capabilities = [
    {
      icon: Target,
      title: "Post Research Problems",
      description:
        "Define real-world R&D problem statements, technical constraints, and target outcomes clearly for research partners.",
    },
    {
      icon: Users,
      title: "Connect With Academic Experts",
      description:
        "Collaborate directly with university faculty, specialized labs, and dedicated research teams aligned with your domain.",
    },
    {
      icon: Activity,
      title: "Track TRL 1–9 Progress",
      description:
        "Follow project maturity across Technology Readiness Levels—from early proof-of-concept to operational deployment.",
    },
    {
      icon: ShieldCheck,
      title: "Verify Technical Literature",
      description:
        "Audit citations, validate active DOIs via Crossref, and ensure technical claims are backed by reliable sources.",
    },
    {
      icon: BookOpen,
      title: "Centralized R&D Vault",
      description:
        "Organize scientific papers, technical notes, and supporting studies in one searchable workspace for your team.",
    },
    {
      icon: FileDown,
      title: "Export Structured Reports",
      description:
        "Generate clean DOCX and PDF research briefs, milestone summaries, and technical manuscripts for stakeholders.",
    },
  ];

  const businessTeams = [
    {
      role: "R&D & Innovation Leaders",
      badge: "Strategy",
      icon: Briefcase,
      description:
        "Identify academic partners for complex technical bottlenecks and monitor collaborative projects with clear readiness milestones.",
      points: [
        "Structured R&D problem briefs",
        "University lab & team alignment",
        "TRL 1–9 stage visibility",
      ],
    },
    {
      role: "Product & Engineering Teams",
      badge: "Applied R&D",
      icon: Rocket,
      description:
        "Bridge validated laboratory breakthroughs into scalable prototypes, pilot tests, and production engineering workflows.",
      points: [
        "Lab-to-pilot milestone tracking",
        "Shared technical documentation",
        "Actionable research deliverables",
      ],
    },
    {
      role: "Technical & Research Analysts",
      badge: "Intelligence",
      icon: Microscope,
      description:
        "Evaluate state-of-the-art scientific literature, organize references, and prepare verified evidence briefs for leadership.",
      points: [
        "DOI-based literature import",
        "Verified citations & references",
        "Clean DOCX / PDF exports",
      ],
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Post Problem Brief",
      desc: "Outline your industry challenge, technical requirements, and desired research outcomes.",
      icon: Target,
    },
    {
      step: "02",
      title: "Match Research Team",
      desc: "Connect with university expertise, faculty supervisors, and specialized academic teams.",
      icon: Users,
    },
    {
      step: "03",
      title: "Track TRL 1–9 Progress",
      desc: "Follow joint execution from basic research and lab validation to prototype demonstration.",
      icon: Activity,
    },
    {
      step: "04",
      title: "Adopt Industry Solution",
      desc: "Receive verified reports, documented evidence, and deployment-ready R&D outcomes.",
      icon: Rocket,
    },
  ];

  const benefits = [
    "Access specialized academic expertise without building every lab from scratch",
    "Track collaborative R&D projects transparently using TRL 1–9 milestones",
    "Keep technical literature, notes, and project briefs in one workspace",
    "Verify references, DOIs, and research integrity behind every deliverable",
    "Turn university research into practical, real-world business solutions",
  ];

  const companyFaqs = [
    {
      q: "How can companies start a research collaboration on RescholRabbit?",
      a: "Companies can define their R&D challenge or problem statement, connect with aligned university researchers and teams, and manage milestones together inside one shared workspace.",
    },
    {
      q: "How does TRL 1–9 tracking help business stakeholders?",
      a: "Technology Readiness Levels (TRL 1–9) give R&D and leadership teams a clear, standardized view of where a project stands—from early lab principles (TRL 1–3) and prototyping (TRL 4–6) to operational readiness (TRL 7–9).",
    },
    {
      q: "Can our internal R&D team also use RescholRabbit for literature and reports?",
      a: "Yes. Internal analysts and engineers can use the Literature Vault, DOI import, citation verification, and DOCX/PDF export tools to create structured, verifiable technical briefs.",
    },
    {
      q: "Is company R&D information kept confidential?",
      a: "Yes. Problem briefs, internal notes, and project workspaces stay restricted to authorized team members and selected collaboration partners.",
    },
  ];

  return (
    <main className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F2FAFC] via-white to-[#E5F6F9] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <Building2 size={15} />
              Solutions for Companies
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
              Turn Academic Expertise Into{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Real Business Solutions.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              Post practical R&amp;D challenges, collaborate with specialized
              university research teams, verify technical evidence, and track
              projects across TRL 1–9 milestones.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1689B2]/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Collaborate With Academia
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="https://app.rescolrabbit.com"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1689B2]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#1689B2] transition-all hover:-translate-y-0.5 hover:border-[#16A6B5] hover:bg-[#F4FAFC]"
              >
                Get Started
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="rounded-3xl border border-[#16A6B5]/15 bg-white p-6 shadow-xl shadow-[#1689B2]/10 sm:p-8">
              <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-[#111827]">
                      Industry R&amp;D Hub
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      From problem brief to market-ready solution
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-[11px] font-bold text-[#1689B2]">
                  TRL 1–9
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    label: "Industry Problem Statements",
                    tag: "Scoped Briefs",
                  },
                  {
                    label: "University Expert & Lab Matching",
                    tag: "Academic Teams",
                  },
                  {
                    label: "TRL 1–9 Milestone Progress Tracking",
                    tag: "Readiness",
                  },
                  {
                    label: "Verified Literature & DOI Evidence",
                    tag: "Integrity",
                  },
                  {
                    label: "Structured DOCX & PDF Deliverables",
                    tag: "Reports",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-[#F9FCFD] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-[#16A6B5]"
                      />
                      <span className="text-xs font-semibold text-[#111827] sm:text-sm">
                        {item.label}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-md bg-white px-2.5 py-1 text-[10px] font-bold text-[#1689B2] ring-1 ring-gray-100">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 -z-10 h-36 w-36 rounded-full bg-[#16A6B5]/15 blur-2xl" />
          </div>
        </div>
      </section>

      {/* 2. INDUSTRY R&D CHALLENGES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Business R&amp;D Challenges
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Bridge the Gap Between{" "}
              <span className="text-[#16A6B5]">
                Industry Needs &amp; Academic Labs.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Solve complex technical problems faster without disconnected
              outreach or opaque research progress.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {challenges.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-100 bg-[#F9FCFD] p-6 transition hover:border-[#16A6B5]/35 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES (6 CARDS) */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              How We Help Companies
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Structured Collaboration From Brief to Deployment.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Everything business R&amp;D teams need to initiate, monitor, and
              verify collaborative research projects.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5]/40 hover:shadow-xl hover:shadow-[#1689B2]/10 sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16A6B5]/10 text-[#1689B2] transition-all group-hover:bg-gradient-to-br group-hover:from-[#1689B2] group-hover:to-[#16A6B5] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-[#111827]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BUSINESS TEAMS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              For Enterprise Teams
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Built for{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                R&amp;D, Product &amp; Strategy Teams.
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {businessTeams.map((team) => {
              const Icon = team.icon;
              return (
                <div
                  key={team.role}
                  className="flex flex-col rounded-2xl border border-gray-100 bg-[#F9FCFD] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#16A6B5]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1689B2]/8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-xs font-bold text-[#1689B2]">
                      {team.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[#111827]">
                    {team.role}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {team.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-gray-200/70 pt-5">
                    {team.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-xs font-semibold text-[#111827] sm:text-sm"
                      >
                        <CheckCircle2
                          size={16}
                          className="shrink-0 text-[#16A6B5]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. COLLABORATION WORKFLOW */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Collaboration Workflow
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Company → University → Research Team → Industry Solution
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2]">
                      <Icon size={20} />
                    </div>
                    <span className="text-xl font-extrabold text-[#16A6B5]/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BENEFITS & COMPARISON */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Research Meets Real Business
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Practical R&amp;D Backed by Academic Rigor.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Bring structured milestone tracking, verified evidence, and
              specialized university talent directly into your innovation
              pipeline.
            </p>

            <div className="mt-7 space-y-3.5">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-[#16A6B5]"
                  />
                  <p className="text-sm font-semibold text-[#334155]">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Ad-Hoc R&amp;D Sourcing
                </p>
                <ul className="mt-4 space-y-3 text-xs font-medium text-gray-600 sm:text-sm">
                  <li>• Slow external lab discovery</li>
                  <li>• Unclear project readiness stages</li>
                  <li>• Scattered technical PDFs</li>
                  <li>• Manual evidence verification</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#16A6B5]/40 bg-gradient-to-br from-[#F2FAFC] to-[#E6F6FA] p-6 shadow-md shadow-[#1689B2]/8">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
                  <Building2 size={14} />
                  With RescholRabbit
                </p>
                <ul className="mt-4 space-y-3 text-xs font-semibold text-[#111827] sm:text-sm">
                  <li>✓ Direct academic expert matching</li>
                  <li>✓ Live TRL 1–9 progress tracking</li>
                  <li>✓ Centralized R&amp;D Literature Vault</li>
                  <li>✓ Verified DOI &amp; report exports</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COMPANY FAQ */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Questions &amp; Answers
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Frequently Asked by Companies
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {companyFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="text-sm font-extrabold text-[#111827] sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#1689B2] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-gray-100 px-6 pb-5 pt-3.5 text-sm leading-relaxed text-[#64748B]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Turn Research Into Business Value?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
            Post your research problem, collaborate with university experts, and
            track progress from discovery to deployment.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#1689B2] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
            >
              Contact Us
              <ArrowRight size={17} />
            </Link>

            <a
              href="https://app.rescolrabbit.com"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/20 sm:w-auto"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Companies;