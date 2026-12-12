import { useState } from "react";
import {
  Archive,
  FolderKanban,
  Link2,
  FileSearch,
  BookOpen,
  Tag,
  CheckCircle2,
  Search,
} from "lucide-react";

const LiteratureManagement = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const features = [
    {
      title: "Literature Vault",
      description:
        "Store all collected research papers and reading materials in one structured, searchable vault.",
      icon: Archive,
    },
    {
      title: "Research Paper Organization",
      description:
        "Arrange papers cleanly across projects, chapters, and thematic reading lists.",
      icon: FolderKanban,
    },
    {
      title: "DOI-Based Paper Import",
      description:
        "Add publications instantly by entering a Digital Object Identifier instead of manual entry.",
      icon: Link2,
    },
    {
      title: "Crossref Metadata Retrieval",
      description:
        "Automatically pull verified titles, author lists, journal details, and publication years via Crossref.",
      icon: FileSearch,
    },
    {
      title: "Reference Library Management",
      description:
        "Maintain a clean, reusable reference library ready to cite across drafts and manuscripts.",
      icon: BookOpen,
    },
    {
      title: "Research Source Categorization",
      description:
        "Classify sources using custom tags, methodology labels, and topic categories for fast filtering.",
      icon: Tag,
    },
  ];

  const categories = ["All", "Primary Studies", "Methodology", "Reviews"];

  const samplePapers = [
    {
      title: "Clinical Validation of Decision-Support Workflows",
      authors: "Patel, R., & Lindqvist, M.",
      journal: "Journal of Biomedical Informatics",
      doi: "10.1016/j.jbi.2025.104219",
      category: "Primary Studies",
    },
    {
      title: "Mixed-Methods Framework for Applied R&D Evaluation",
      authors: "Kulkarni, S., & Weber, T.",
      journal: "Research Methodology Quarterly",
      doi: "10.1080/13645579.2024.219402",
      category: "Methodology",
    },
    {
      title: "Systematic Review of Academic–Industry Technology Transfer",
      authors: "Chen, L., & Novak, A.",
      journal: "Scientometrics Review",
      doi: "10.1007/s11192-025-04912-x",
      category: "Reviews",
    },
  ];

  const filteredPapers =
    selectedCategory === "All"
      ? samplePapers
      : samplePapers.filter((paper) => paper.category === selectedCategory);

  return (
    <section className="bg-[#F7FBFD] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Heading + 6 Feature Cards */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <Archive size={14} />
              Literature Management
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Organize Research Literature{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Systematically.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Import papers by DOI, retrieve clean Crossref metadata, and keep
              your entire reference library categorized inside a structured
              Literature Vault.
            </p>

            {/* 2x3 Compact Feature Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-gray-200/80 bg-white p-4.5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#16A6B5]/40 hover:shadow-lg hover:shadow-[#1689B2]/8"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2] transition-colors group-hover:bg-gradient-to-br group-hover:from-[#1689B2] group-hover:to-[#16A6B5] group-hover:text-white">
                        <Icon size={19} />
                      </div>
                      <h3 className="text-sm font-extrabold text-[#111827] group-hover:text-[#1689B2]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Literature Vault & Crossref Preview */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-gray-200/90 bg-white shadow-2xl shadow-sky-950/8">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-gray-100 bg-white px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#111827]">
                      Literature Vault
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      DOI Import &amp; Reference Library
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-600">
                  <CheckCircle2 size={13} />
                  Crossref Synced
                </span>
              </div>

              {/* Body */}
              <div className="bg-gradient-to-br from-[#F6FBFD] to-[#EAF7FA] p-5 sm:p-6">
                {/* DOI Import Box */}
                <div className="rounded-2xl border border-[#16A6B5]/25 bg-white p-4 shadow-xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1689B2]">
                    DOI-Based Paper Import
                  </p>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <div className="flex flex-1 items-center gap-2 rounded-xl border border-gray-200 bg-[#F9FCFD] px-3 py-2 text-xs text-[#111827]">
                      <Search size={14} className="shrink-0 text-[#16A6B5]" />
                      <span className="truncate font-medium">
                        10.1016/j.jbi.2025.104219
                      </span>
                    </div>
                    <span className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-4 py-2 text-xs font-bold text-white">
                      Retrieve Metadata
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-[#64748B]">
                    Crossref metadata retrieved: Authors, Journal, Year &amp; DOI record
                  </p>
                </div>

                {/* Category Filter Pills */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {categories.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                          isActive
                            ? "bg-[#1689B2] text-white shadow-xs"
                            : "border border-gray-200 bg-white text-[#64748B] hover:border-[#16A6B5]/40 hover:text-[#1689B2]"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Categorized Papers List */}
                <div className="mt-4 space-y-3">
                  {filteredPapers.map((paper) => (
                    <div
                      key={paper.doi}
                      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-xs transition hover:border-[#16A6B5]/40"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-xs font-extrabold leading-snug text-[#111827] sm:text-sm">
                          {paper.title}
                        </h4>
                        <span className="shrink-0 rounded-full bg-[#16A6B5]/12 px-2.5 py-1 text-[10px] font-bold text-[#1689B2]">
                          {paper.category}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs text-[#64748B]">
                        {paper.authors} &bull; {paper.journal}
                      </p>

                      <p className="mt-2 text-[11px] font-semibold text-[#1689B2]">
                        DOI: {paper.doi}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiteratureManagement;