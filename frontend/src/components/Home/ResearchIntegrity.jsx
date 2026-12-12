import {
  ShieldCheck,
  FileCheck2,
  Link2,
  ListChecks,
  CheckCircle2,
  ArrowRight,
  ScanSearch,
} from "lucide-react";

const ResearchIntegrity = () => {
  const integrityFeatures = [
    {
      title: "Plagiarism Checking",
      description:
        "Deep similarity scanning across academic publications and web sources to protect originality before submission.",
      icon: ScanSearch,
    },
    {
      title: "Citation Verification",
      description:
        "Confirms every in-text citation accurately supports the claim and matches your bibliography with zero fabricated sources.",
      icon: FileCheck2,
    },
    {
      title: "DOI Verification",
      description:
        "Automatically resolves every Digital Object Identifier against live Crossref and publisher registries to catch dead links.",
      icon: Link2,
    },
    {
      title: "Reference Validation",
      description:
        "Audits author names, publication years, volume numbers, and style formatting across APA, IEEE, MLA, and Chicago.",
      icon: ListChecks,
    },
  ];

  const auditRows = [
    {
      label: "Plagiarism Checking",
      result: "99.4% Original",
      detail: "0 uncited matches found",
      status: "Passed",
    },
    {
      label: "Citation Verification",
      result: "86 / 86 Matched",
      detail: "All in-text claims verified",
      status: "Verified",
    },
    {
      label: "DOI Verification",
      result: "100% Active",
      detail: "Crossref & PubMed resolved",
      status: "Resolved",
    },
    {
      label: "Reference Validation",
      result: "APA 7th Compliant",
      detail: "Metadata & years audited",
      status: "Valid",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Live Integrity Audit Report Card */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative rounded-3xl border border-gray-100 bg-gradient-to-br from-[#F4FAFC] via-[#EDF8FB] to-[#E3F4F8] p-5 shadow-xl shadow-sky-950/5 sm:p-7">
              {/* Decorative Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#16A6B5]/15 blur-2xl"
              />

              {/* Main Audit Panel */}
              <div className="relative rounded-2xl border border-white/90 bg-white p-5 shadow-sm sm:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white shadow-sm">
                      <ShieldCheck size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#0B1528]">
                        Integrity Audit Report
                      </p>
                      <p className="text-xs text-gray-500">
                        Manuscript_Final_v4.docx
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                    <CheckCircle2 size={14} />
                    Submission Ready
                  </span>
                </div>

                {/* Overall Score Bar */}
                <div className="mt-4 rounded-xl border border-gray-100 bg-[#F8FBFD] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-600">
                      Overall Verification Score
                    </span>
                    <span className="text-base font-extrabold text-[#1689B2]">
                      99.4%
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-gray-200/70">
                    <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-[#1689B2] to-[#16A6B5]" />
                  </div>
                </div>

                {/* 4 Verification Rows */}
                <div className="mt-4 space-y-2.5">
                  {auditRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3 transition hover:border-[#16A6B5]/40"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-emerald-500"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#0B1528] sm:text-sm">
                            {row.label}
                          </p>
                          <p className="text-[11px] text-gray-500">
                            {row.detail}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-extrabold text-[#1689B2]">
                          {row.result}
                        </p>
                        <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                          {row.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Verified DOI Snippet Footer */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#16A6B5]/25 bg-[#F2FAFC] px-4 py-3 text-xs">
                  <span className="font-semibold text-[#0B1528]">
                    DOI: 10.1038/s41591-025-01842
                  </span>
                  <span className="font-bold text-[#1689B2]">
                    ✓ Crossref Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Heading + 4 Feature Cards */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <ShieldCheck size={14} />
              Research Integrity
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1528] sm:text-4xl">
              Check the Writing.{" "}
              <span className="block bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Verify the References.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Eliminate unverified claims, broken DOIs, and accidental overlap
              before peer review. Every manuscript is backed by real, traceable
              academic evidence.
            </p>

            {/* 2x2 Feature Cards Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {integrityFeatures.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-gray-100 bg-[#F9FCFD] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#16A6B5]/40 hover:bg-white hover:shadow-lg hover:shadow-[#1689B2]/8"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2] transition-colors group-hover:bg-gradient-to-br group-hover:from-[#1689B2] group-hover:to-[#16A6B5] group-hover:text-white">
                      <Icon size={20} />
                    </div>

                    <h3 className="mt-3.5 text-base font-extrabold text-[#0B1528]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Action Link */}
            <div className="mt-7">
              <a
                href="https://app.rescolrabbit.com"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                Verify Your Manuscript
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchIntegrity;