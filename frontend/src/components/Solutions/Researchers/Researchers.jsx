import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Microscope,
  BookOpen,
  FileText,
  Quote,
  FolderKanban,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileDown,
  GraduationCap,
  Sparkles,
  Layers,
  Link2,
  AlertCircle,
  ChevronDown,
  PenTool,
  Search,
} from "lucide-react";

const Researchers = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const challenges = [
    {
      title: "Scattered Papers & Notes",
      description:
        "PDFs saved across desktop folders, browser tabs, and separate note apps make it hard to recall key findings while writing.",
      icon: Layers,
    },
    {
      title: "Time-Consuming Citations",
      description:
        "Switching between APA, Harvard, IEEE, or BibTeX formats manually introduces errors and slows down submission.",
      icon: Quote,
    },
    {
      title: "Unverified DOIs & References",
      description:
        "Incomplete metadata, broken DOIs, or mismatched in-text citations risk desk rejections during peer review.",
      icon: AlertCircle,
    },
    {
      title: "Fragmented Thesis Drafts",
      description:
        "Managing multiple chapter files, revisions, and feedback across disconnected documents creates version confusion.",
      icon: FileText,
    },
  ];

  const solutions = [
    {
      icon: FolderKanban,
      title: "Organize Your Research",
      description:
        "Manage research projects, reading notes, source collections, and milestones inside one centralized workspace.",
    },
    {
      icon: BookOpen,
      title: "Manage Literature Vault",
      description:
        "Import papers by DOI, pull Crossref metadata automatically, and categorize your literature library by topic.",
    },
    {
      icon: PenTool,
      title: "Develop Manuscripts",
      description:
        "Structure and draft research papers, thesis chapters, and full dissertations with AI-assisted writing support.",
    },
    {
      icon: Quote,
      title: "Manage Citations",
      description:
        "Format references cleanly across APA, Harvard, IEEE, and MLA styles while keeping every bibliography synchronized.",
    },
    {
      icon: ShieldCheck,
      title: "Verify Research Integrity",
      description:
        "Check writing originality, validate active DOIs, and review citations that need attention before submission.",
    },
    {
      icon: FileDown,
      title: "Export Clean Manuscripts",
      description:
        "Download submission-ready DOCX and print-grade PDF documents with properly structured chapters and references.",
    },
  ];

  const researcherStages = [
    {
      role: "PhD & Master's Scholars",
      badge: "Thesis & Dissertation",
      icon: GraduationCap,
      description:
        "Keep multi-year reading lists, chapter outlines, and dissertation bibliographies organized from proposal to defense.",
      highlights: [
        "Multi-chapter thesis structure",
        "Literature review synthesis",
        "Supervisor-ready draft exports",
      ],
    },
    {
      role: "Faculty & Postdoc Authors",
      badge: "Journal Publishing",
      icon: Microscope,
      description:
        "Manage parallel paper submissions, reuse verified reference collections, and streamline peer-review revisions.",
      highlights: [
        "Crossref DOI metadata import",
        "Fast APA / IEEE style switching",
        "Pre-submission citation checks",
      ],
    },
    {
      role: "Independent & Applied Researchers",
      badge: "Reports & R&D",
      icon: Sparkles,
      description:
        "Turn scattered technical studies into structured whitepapers, evidence briefs, and verifiable research reports.",
      highlights: [
        "Topic & tag categorization",
        "Source-linked reading notes",
        "Clean DOCX & PDF publishing",
      ],
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Collect & Categorize",
      desc: "Add papers via DOI, fetch Crossref metadata, and group readings inside your Literature Vault.",
      icon: Search,
    },
    {
      step: "02",
      title: "Synthesize & Draft",
      desc: "Connect reading notes directly to chapters and develop structured manuscripts in one editor.",
      icon: PenTool,
    },
    {
      step: "03",
      title: "Verify & Audit",
      desc: "Run writing checks, confirm active DOIs, and verify that every citation matches its source.",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: "Export & Submit",
      desc: "Export polished DOCX or PDF manuscripts ready for journal submission or thesis review.",
      icon: FileDown,
    },
  ];

  const benefits = [
    "Keep all research papers, notes, and drafts in one organized place",
    "Automate DOI imports and Crossref metadata retrieval",
    "Structure multi-chapter theses, dissertations, and journal manuscripts",
    "Catch citation mismatches and unverified references early",
    "Spend more time on discovery and analysis instead of formatting",
  ];

  const researcherFaqs = [
    {
      q: "How does DOI-based paper import work?",
      a: "Simply enter a paper's Digital Object Identifier (DOI) inside your Literature Vault, and RescholRabbit retrieves structured bibliographic metadata—including title, authors, journal, and publication year—via Crossref.",
    },
    {
      q: "Can I manage a complete PhD thesis or multi-chapter dissertation?",
      a: "Yes. You can organize your manuscript chapter by chapter, link literature notes directly to sections, track drafting progress, and export the complete document in DOCX or PDF.",
    },
    {
      q: "Which citation styles are supported?",
      a: "You can organize references and format citations across standard academic styles including APA, Harvard, IEEE, MLA, and BibTeX without manually retyping bibliographies.",
    },
    {
      q: "What checks are included before I submit my paper?",
      a: "You can review writing originality, verify active DOIs, validate reference metadata, and ensure every in-text citation aligns with your reference list.",
    },
  ];

  return (
    <main className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F2FAFC] via-white to-[#E5F6F9] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <Microscope size={15} />
              Solutions for Researchers
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
              Make Your Research{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                More Organized &amp; Productive.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              Bring your research projects, literature vault, reference library,
              verification checks, and manuscripts together in one connected
              research workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://app.rescolrabbit.com"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1689B2]/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Get Started
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1689B2]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#1689B2] transition-all hover:-translate-y-0.5 hover:border-[#16A6B5] hover:bg-[#F4FAFC]"
              >
                Explore Features
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="rounded-3xl border border-[#16A6B5]/15 bg-white p-6 shadow-xl shadow-[#1689B2]/10 sm:p-8">
              <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
                    <Microscope size={22} />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-[#111827]">
                      Researcher Workspace
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      From literature discovery to final manuscript
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-[11px] font-bold text-[#1689B2]">
                  All-in-One
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    label: "Research Projects & Outlines",
                    tag: "Structured",
                  },
                  {
                    label: "Literature Vault & DOI Import",
                    tag: "Crossref Sync",
                  },
                  {
                    label: "Chapter & Manuscript Drafting",
                    tag: "AI-Assisted",
                  },
                  {
                    label: "Citation, DOI & Integrity Checks",
                    tag: "Verified",
                  },
                  {
                    label: "DOCX & Print-Ready PDF Export",
                    tag: "Submission Ready",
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

      {/* 2. CHALLENGES SECTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Research Challenges
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Research Should Be About Discovery,{" "}
              <span className="text-[#16A6B5]">Not Disorganization.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Managing scattered papers, references, notes, and manuscript
              drafts across disconnected tools slows down academic work.
              RescholRabbit removes the friction.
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

      {/* 3. CORE SOLUTIONS SECTION (6 CARDS) */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              How We Help
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Everything Your Research Workflow Needs.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Purpose-built tools covering literature import, structured
              writing, citation integrity, and publication-ready export.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((item) => {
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

      {/* 4. WHO BENEFITS (RESEARCHER STAGES) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Built For Every Stage
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Tailored Support Across{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Academic &amp; Applied Roles.
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {researcherStages.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.role}
                  className="flex flex-col rounded-2xl border border-gray-100 bg-[#F9FCFD] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#16A6B5]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1689B2]/8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-xs font-bold text-[#1689B2]">
                      {stage.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[#111827]">
                    {stage.role}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {stage.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-gray-200/70 pt-5">
                    {stage.highlights.map((point) => (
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

      {/* 5. STEP-BY-STEP RESEARCHER WORKFLOW */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Your Daily Workflow
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              From First Paper to Final Submission.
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

      {/* 6. BENEFITS & COMPARISON SECTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Research Made Simpler
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Spend More Time on Research. Less Time Managing It.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              RescholRabbit brings essential academic activities into one place
              so you can focus on analysis, insight, and high-quality writing.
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
                  Disconnected Tools
                </p>
                <ul className="mt-4 space-y-3 text-xs font-medium text-gray-600 sm:text-sm">
                  <li>• PDFs lost across local folders</li>
                  <li>• Manual bibliography retyping</li>
                  <li>• Multiple draft versions</li>
                  <li>• Unchecked DOIs &amp; links</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#16A6B5]/40 bg-gradient-to-br from-[#F2FAFC] to-[#E6F6FA] p-6 shadow-md shadow-[#1689B2]/8">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
                  <Link2 size={14} />
                  With RescholRabbit
                </p>
                <ul className="mt-4 space-y-3 text-xs font-semibold text-[#111827] sm:text-sm">
                  <li>✓ Centralized Literature Vault</li>
                  <li>✓ Instant Crossref DOI import</li>
                  <li>✓ Unified chapter manuscripts</li>
                  <li>✓ Verified citations &amp; exports</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RESEARCHER FAQ */}
      <section className="bg-[#F7FBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Questions &amp; Answers
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Frequently Asked by Researchers
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {researcherFaqs.map((faq, idx) => {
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
            Ready to Organize Your Research?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
            Bring your literature, manuscripts, and citation workflow together
            with RescholRabbit.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://app.rescolrabbit.com"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#1689B2] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
            >
              Get Started Today
              <ArrowRight size={17} />
            </a>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/20 sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Researchers;