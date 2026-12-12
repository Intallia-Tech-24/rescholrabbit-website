import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  FileText,
  Activity,
  ShieldCheck,
  BookOpen,
  Network,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Layers,
  Building2,
  ChevronDown,
  ClipboardCheck,
  Compass,
} from "lucide-react";

const Universities = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const challenges = [
    {
      title: "Scattered Supervision Threads",
      description:
        "Thesis drafts, advisor feedback, and chapter revisions get buried across long email chains and multiple file versions.",
      icon: Layers,
    },
    {
      title: "Limited Milestone Visibility",
      description:
        "Departments and supervisors lack a single view to monitor student progress from literature review to final defense.",
      icon: AlertCircle,
    },
    {
      title: "Manual Reference Verification",
      description:
        "Faculty spend valuable hours checking student citations, broken DOIs, and bibliography formatting by hand.",
      icon: FileText,
    },
    {
      title: "Siloed Industry Collaboration",
      description:
        "Bridging university research labs with practical industry R&D problems often lacks structured milestone tracking.",
      icon: Building2,
    },
  ];

  const capabilities = [
    {
      icon: ClipboardCheck,
      title: "Review Research Drafts",
      description:
        "Inspect student chapters, dissertations, and journal manuscripts in a clean, organized review environment.",
    },
    {
      icon: Activity,
      title: "Monitor Student Progress",
      description:
        "Track research milestones, drafting stages, and submission readiness across scholars and research cohorts.",
    },
    {
      icon: Users,
      title: "Coordinate Supervisors & Teams",
      description:
        "Keep primary advisors, co-supervisors, and lab members aligned on shared research deliverables.",
    },
    {
      icon: ShieldCheck,
      title: "Verify Citations & Integrity",
      description:
        "Support academic integrity by reviewing writing originality, validating DOIs, and auditing reference lists.",
    },
    {
      icon: BookOpen,
      title: "Shared Literature Vaults",
      description:
        "Help research groups organize papers, Crossref metadata, and categorized source libraries in one place.",
    },
    {
      icon: Network,
      title: "Industry R&D Collaboration",
      description:
        "Connect faculty expertise and labs with company research problems while tracking TRL 1–9 readiness.",
    },
  ];

  const campusRoles = [
    {
      role: "Faculty & Thesis Supervisors",
      badge: "Mentorship",
      icon: GraduationCap,
      description:
        "Spend less time chasing draft versions and more time guiding research methodology, arguments, and publication quality.",
      points: [
        "Structured chapter-by-chapter review",
        "Clear visibility into scholar milestones",
        "Verified citations and DOI checks",
      ],
    },
    {
      role: "Departments & Research Offices",
      badge: "Oversight",
      icon: Compass,
      description:
        "Standardize thesis workflows, elevate research integrity standards, and showcase applied academic capabilities.",
      points: [
        "Unified cohort & project tracking",
        "Consistent DOCX / PDF export standards",
        "Academic–industry partnership readiness",
      ],
    },
    {
      role: "Graduate Scholars & Lab Teams",
      badge: "Execution",
      icon: Users,
      description:
        "Give PhD and Master's students a structured workspace to organize readings, draft chapters, and collaborate seamlessly.",
      points: [
        "Centralized Literature Vault",
        "APA, Harvard & IEEE citation support",
        "Collaborative lab notes and drafts",
      ],
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Set Up Research Teams",
      desc: "Organize departments, faculty supervisors, and student scholars around structured research projects.",
      icon: Users,
    },
    {
      step: "02",
      title: "Supervise & Review Drafts",
      desc: "Monitor literature synthesis, chapter progress, and manuscript quality inside one shared hub.",
      icon: ClipboardCheck,
    },
    {
      step: "03",
      title: "Strengthen Integrity",
      desc: "Check writing originality, resolve DOIs via Crossref, and validate references prior to defense or submission.",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: "Collaborate With Industry",
      desc: "Connect academic teams to real-world company problems and track progress from TRL 1 to TRL 9.",
      icon: Network,
    },
  ];

  const benefits = [
    "Centralize thesis supervision, drafts, and milestone reviews",
    "Help scholars maintain verified citations and clean references",
    "Coordinate co-supervisors and multi-member lab teams smoothly",
    "Connect departmental expertise with real-world industry R&D briefs",
    "Export clean, submission-ready DOCX and PDF manuscripts",
  ];

  const universityFaqs = [
    {
      q: "How does RescholRabbit help thesis and PhD supervisors?",
      a: "Supervisors can review structured chapters, monitor student drafting progress, and verify that literature libraries and citations are properly organized without digging through scattered email attachments.",
    },
    {
      q: "Can multiple faculty members and lab teams collaborate on one project?",
      a: "Yes. Co-supervisors, postdocs, and graduate researchers can coordinate within shared research workspaces with clear visibility into project milestones and manuscript status.",
    },
    {
      q: "How does RescholRabbit support academic integrity?",
      a: "The platform combines plagiarism checking, in-text citation verification, Crossref DOI validation, and reference auditing so drafts are thoroughly checked before journal submission or defense.",
    },
    {
      q: "How can universities participate in industry collaboration?",
      a: "Universities can connect research teams with practical problem statements posted by companies and track joint R&D milestones using Technology Readiness Levels (TRL 1–9).",
    },
  ];

  return (
    <main className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F2FAFC] via-white to-[#E5F6F9] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <GraduationCap size={15} />
              Solutions for Universities
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
              Elevate Campus Research{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Supervision &amp; Impact.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              Help faculty supervisors, graduate scholars, and research offices
              review drafts, monitor progress, strengthen citation integrity,
              and connect academic expertise with industry challenges.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1689B2]/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Partner With Us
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
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-[#111827]">
                      University Supervision Hub
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Structured oversight across scholars &amp; labs
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-[11px] font-bold text-[#1689B2]">
                  Campus Ready
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    label: "Thesis & Dissertation Draft Review",
                    tag: "Supervision",
                  },
                  {
                    label: "Scholar Milestone & Progress Tracking",
                    tag: "Visibility",
                  },
                  {
                    label: "Supervisor & Lab Team Coordination",
                    tag: "Collaborative",
                  },
                  {
                    label: "Plagiarism, Citation & DOI Verification",
                    tag: "Integrity",
                  },
                  {
                    label: "Industry Research & TRL 1–9 Alignment",
                    tag: "Real Impact",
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

      {/* 2. CAMPUS CHALLENGES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Academic Challenges
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Supervising Research Shouldn&apos;t Mean{" "}
              <span className="text-[#16A6B5]">Chasing Scattered Files.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Universities balance thesis mentoring, research integrity, and
              external partnerships across disconnected tools. RescholRabbit
              unifies them.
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
              How We Help Universities
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Built for Research Supervision &amp; Collaboration.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Everything departments, supervisors, and scholars need to manage
              high-integrity academic research at scale.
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

      {/* 4. CAMPUS ROLES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Across Your Institution
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Supporting Every Role on{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Campus.
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {campusRoles.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.role}
                  className="flex flex-col rounded-2xl border border-gray-100 bg-[#F9FCFD] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#16A6B5]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1689B2]/8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-xs font-bold text-[#1689B2]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[#111827]">
                    {item.role}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-gray-200/70 pt-5">
                    {item.points.map((point) => (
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

      {/* 5. UNIVERSITY WORKFLOW */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Institutional Workflow
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              From Campus Labs to Real-World Solutions.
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
              Why Universities Choose RescholRabbit
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Stronger Supervision. Higher Research Integrity.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Give faculty and scholars a single organized environment that
              replaces fragmented emails and connects campus research with real
              industry impact.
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
                  Traditional Supervision
                </p>
                <ul className="mt-4 space-y-3 text-xs font-medium text-gray-600 sm:text-sm">
                  <li>• Drafts scattered in email threads</li>
                  <li>• Slow manual citation checks</li>
                  <li>• No unified milestone visibility</li>
                  <li>• Ad-hoc industry coordination</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#16A6B5]/40 bg-gradient-to-br from-[#F2FAFC] to-[#E6F6FA] p-6 shadow-md shadow-[#1689B2]/8">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
                  <GraduationCap size={14} />
                  With RescholRabbit
                </p>
                <ul className="mt-4 space-y-3 text-xs font-semibold text-[#111827] sm:text-sm">
                  <li>✓ Centralized draft &amp; chapter hub</li>
                  <li>✓ Built-in DOI &amp; citation audit</li>
                  <li>✓ Clear scholar progress tracking</li>
                  <li>✓ TRL 1–9 industry project alignment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. UNIVERSITY FAQ */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Questions &amp; Answers
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Frequently Asked by Universities
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {universityFaqs.map((faq, idx) => {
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
            Ready to Empower Your University Research?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
            Bring faculty supervision, student research integrity, and industry
            collaboration into one connected workspace.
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

export default Universities;