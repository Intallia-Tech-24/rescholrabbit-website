import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Sparkles,
  Quote,
  Layers,
  FileDown,
  CheckCircle2,
  Search,
  FileText,
  Download,
  ArrowRight,
  Check,
} from "lucide-react";

const ResearchWorkspace = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const features = [
    {
      id: "literature",
      title: "Literature Management",
      shortDesc:
        "Import PDFs, highlight key findings, and organize papers with smart tags and collections.",
      icon: BookOpen,
      badge: "142 Papers Indexed",
      previewTitle: "Literature Library",
      renderPreview: () => (
        <div className="space-y-3">
          {/* Search Bar */}
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 shadow-xs">
            <Search size={15} className="text-[#1689B2]" />
            <span className="text-xs text-gray-400">
              Search papers, DOIs, authors, or tags...
            </span>
          </div>

          {/* Paper Items */}
          {[
            {
              title: "Transformer Architectures in Clinical Diagnostics",
              meta: "Nature Medicine • 2025 • 18 Highlights",
              tag: "AI Healthcare",
            },
            {
              title: "Low-Carbon Grid Optimization via Reinforcement Learning",
              meta: "IEEE Transactions • 2024 • 11 Highlights",
              tag: "Clean Energy",
            },
            {
              title: "Automated Citation Verification in Peer Review",
              meta: "Scientometrics • 2025 • 9 Highlights",
              tag: "Methodology",
            },
          ].map((paper) => (
            <div
              key={paper.title}
              className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-xs transition hover:border-[#16A6B5]/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#0B1528] sm:text-sm">
                    {paper.title}
                  </p>
                  <p className="mt-1 text-[11px] text-gray-500">{paper.meta}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#16A6B5]/10 px-2.5 py-1 text-[10px] font-bold text-[#1689B2]">
                  {paper.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "writing",
      title: "AI-Assisted Writing",
      shortDesc:
        "Draft clear academic prose, refine structure, and synthesize evidence without losing your voice.",
      icon: Sparkles,
      badge: "Context-Aware AI",
      previewTitle: "Manuscript Editor",
      renderPreview: () => (
        <div className="space-y-3">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-xs">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1689B2]">
              Section 2.1 — Comparative Findings
            </p>
            <p className="mt-2 text-xs leading-relaxed text-gray-700 sm:text-sm">
              Empirical evaluation across three clinical cohorts demonstrates a{" "}
              <span className="rounded bg-teal-50 px-1.5 py-0.5 font-semibold text-[#1689B2]">
                24.6% reduction in false-positive screening rates
              </span>{" "}
              when multi-modal verification is applied prior to diagnosis.
            </p>
          </div>

          {/* AI Copilot Suggestion Box */}
          <div className="rounded-xl border border-[#16A6B5]/35 bg-gradient-to-br from-[#F2FAFC] to-white p-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1689B2]">
              <Sparkles size={14} />
              AI Writing Assistant
            </div>
            <p className="mt-1.5 text-xs text-gray-600">
              Suggested strengthening transition linking Chen et al. (2024) with
              your Section 3 dataset results.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#1689B2] px-3 py-1.5 text-[11px] font-bold text-white">
                <Check size={12} /> Apply Suggestion
              </span>
              <span className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-gray-600">
                Verify Claims
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "citation",
      title: "Citation Management",
      shortDesc:
        "Generate and verify APA, IEEE, MLA, and BibTeX citations in one click with DOI validation.",
      icon: Quote,
      badge: "100% DOI Verified",
      previewTitle: "Citation & Reference Checker",
      renderPreview: () => (
        <div className="space-y-3">
          {/* Style Pills */}
          <div className="flex flex-wrap gap-2">
            {["APA 7th", "IEEE", "MLA 9th", "Chicago", "BibTeX"].map(
              (style, idx) => (
                <span
                  key={style}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                    idx === 0
                      ? "bg-[#1689B2] text-white"
                      : "border border-gray-200 bg-white text-gray-600"
                  }`}
                >
                  {style}
                </span>
              )
            )}
          </div>

          {/* Formatted Reference Card */}
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-gray-500">
                Verified Bibliography Entry
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600">
                <CheckCircle2 size={11} /> DOI Matched
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#0B1528]">
              Patel, R., &amp; Lindqvist, M. (2025). Multi-stage evidence
              verification in biomedical workflows.{" "}
              <span className="italic">Journal of Applied Informatics</span>,
              42(3), 118–134.
            </p>
            <p className="mt-2 text-[11px] font-semibold text-[#1689B2]">
              https://doi.org/10.1016/j.jbi.2025.104219
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "thesis",
      title: "Thesis & Dissertation",
      shortDesc:
        "Manage multi-chapter manuscripts, track word milestones, and keep complex figures organized.",
      icon: Layers,
      badge: "Chapter Outline",
      previewTitle: "Dissertation Structure",
      renderPreview: () => (
        <div className="space-y-3">
          {/* Word Progress */}
          <div className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#0B1528]">
              <span>Manuscript Progress</span>
              <span className="text-[#1689B2]">18,450 / 25,000 words</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-[#1689B2] to-[#16A6B5]" />
            </div>
          </div>

          {/* Chapters */}
          <div className="space-y-2">
            {[
              { name: "Chapter 1: Introduction & Scope", status: "Approved", color: "text-emerald-600 bg-emerald-50" },
              { name: "Chapter 2: Literature Review", status: "In Review", color: "text-[#1689B2] bg-sky-50" },
              { name: "Chapter 3: Research Methodology", status: "Editing", color: "text-amber-600 bg-amber-50" },
              { name: "Chapter 4: Results & Discussion", status: "Drafting", color: "text-gray-600 bg-gray-100" },
            ].map((ch) => (
              <div
                key={ch.name}
                className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 shadow-xs"
              >
                <span className="text-xs font-semibold text-[#0B1528]">
                  {ch.name}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${ch.color}`}
                >
                  {ch.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "export",
      title: "DOCX / PDF Export",
      shortDesc:
        "Export clean, journal-ready DOCX and print-grade PDF manuscripts with formatted bibliographies.",
      icon: FileDown,
      badge: "Submission Ready",
      previewTitle: "Export Manuscript",
      renderPreview: () => (
        <div className="space-y-3">
          {/* Format Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border-2 border-[#1689B2] bg-white p-3.5 shadow-xs">
              <div className="flex items-center justify-between">
                <FileText size={18} className="text-[#1689B2]" />
                <span className="rounded bg-[#1689B2] px-1.5 py-0.5 text-[9px] font-bold text-white">
                  SELECTED
                </span>
              </div>
              <p className="mt-2 text-xs font-extrabold text-[#0B1528]">
                PDF Document
              </p>
              <p className="text-[11px] text-gray-500">Print &amp; journal ready</p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-3.5 shadow-xs">
              <FileText size={18} className="text-[#16A6B5]" />
              <p className="mt-2 text-xs font-extrabold text-[#0B1528]">
                Word (.DOCX)
              </p>
              <p className="text-[11px] text-gray-500">Editable manuscript</p>
            </div>
          </div>

          {/* Export Checklist */}
          <div className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-xs">
            <div className="space-y-2 text-xs text-gray-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span>Include auto-formatted bibliography (86 citations)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span>Preserve figures, tables &amp; page numbering</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-4 py-2.5 text-xs font-bold text-white">
              <span>Final_Manuscript_2026.pdf</span>
              <span className="inline-flex items-center gap-1">
                <Download size={14} /> Export
              </span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const activeFeature = features[activeIndex];

  return (
    <section className="relative bg-[#F7FBFD] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            Research Workspace
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
            From the First Paper to the{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Final Manuscript.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Every stage of your academic and R&amp;D workflow unified in one
            intelligent, verifiable environment.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: 5 Interactive Feature Tabs */}
          <div className="space-y-3 lg:col-span-5">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = index === activeIndex;

              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[#16A6B5] bg-white shadow-lg shadow-[#1689B2]/10"
                      : "border-gray-200/80 bg-white/70 hover:border-[#16A6B5]/40 hover:bg-white"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                      isActive
                        ? "bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white shadow-sm"
                        : "bg-[#16A6B5]/10 text-[#1689B2] group-hover:bg-[#16A6B5]/20"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-base font-extrabold transition-colors ${
                          isActive ? "text-[#1689B2]" : "text-[#0B1528]"
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-all duration-200 ${
                          isActive
                            ? "translate-x-0 text-[#16A6B5] opacity-100"
                            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                      {feature.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Live Workspace Preview Panel */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-gray-200/90 bg-white shadow-2xl shadow-sky-950/10">
              {/* Window Chrome */}
              <div className="flex items-center justify-between border-b border-gray-100 bg-white px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-bold text-[#0B1528]">
                    {activeFeature.previewTitle}
                  </span>
                </div>

                <span className="rounded-full bg-[#16A6B5]/10 px-3 py-1 text-[11px] font-bold text-[#1689B2]">
                  {activeFeature.badge}
                </span>
              </div>

              {/* Dynamic Preview Body */}
              <div className="bg-gradient-to-br from-[#F4FAFC] via-[#EFF9FC] to-[#E6F5F9] p-5 sm:p-7">
                {activeFeature.renderPreview()}
              </div>

              {/* Preview Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-3.5">
                <p className="text-xs font-medium text-gray-500">
                  Built for speed, accuracy, and academic integrity.
                </p>
                <Link
                  to="/features"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1689B2] transition hover:text-[#16A6B5]"
                >
                  Explore all features
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchWorkspace;