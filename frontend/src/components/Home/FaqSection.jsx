import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  HelpCircle,
  ArrowRight,
  MessageSquareText,
} from "lucide-react";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What is RescholRabbit and who is it built for?",
      answer:
        "RescholRabbit is an all-in-one research workspace designed for individual researchers, universities, and R&D companies. It unifies literature management, AI-assisted academic writing, citation and DOI verification, and industry–academia collaboration in one place.",
    },
    {
      question: "How do Citation Verification and DOI Verification work?",
      answer:
        "Every reference added to your manuscript is automatically cross-checked against live academic registries like Crossref. RescholRabbit verifies that each DOI is active, metadata (authors, year, journal) is accurate, and every in-text citation aligns with your bibliography.",
    },
    {
      question: "Does RescholRabbit check for plagiarism before submission?",
      answer:
        "Yes. Built-in plagiarism checking scans your draft for unintended overlap and uncited matches so you can review flagged passages, refine citations, and submit to journals or thesis committees with confidence.",
    },
    {
      question: "Can I write a full thesis or dissertation and export to DOCX or PDF?",
      answer:
        "Absolutely. You can structure multi-chapter theses and dissertations, track word-count milestones, organize figures and references, and export clean, publication-ready DOCX and print-grade PDF files with formatted bibliographies.",
    },
    {
      question: "How does University–Industry Collaboration with TRL 1–9 tracking work?",
      answer:
        "Companies post R&D challenges, universities match domain-expert faculty and labs, and research teams execute milestones together. Built-in Technology Readiness Level (TRL 1–9) tracking gives both academic and industry stakeholders clear visibility from concept to commercial deployment.",
    },
    {
      question: "Is my unpublished research data and IP kept private?",
      answer:
        "Yes. Your drafts, uploaded PDFs, lab findings, and collaborative R&D briefs stay strictly within your private workspace or authorized team permissions, ensuring institutional confidentiality and intellectual property protection.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="relative bg-[#F7FBFD] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Intro + Support Box */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              <HelpCircle size={14} />
              FAQ
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1528] sm:text-4xl">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Questions.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Quick answers about our research workspace, integrity checks,
              institutional onboarding, and industry collaboration tools.
            </p>

            {/* Still Have Questions Card */}
            <div className="mt-8 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2]">
                <MessageSquareText size={22} />
              </div>

              <h3 className="mt-4 text-base font-extrabold text-[#0B1528]">
                Still have questions?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                Looking for university licensing, enterprise R&amp;D setup, or a
                guided walkthrough? Our team is here to help.
              </p>

              <Link
                to="/contact"
                className="group mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:text-sm"
              >
                Contact Us
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Accordion List */}
          <div className="space-y-3.5 lg:col-span-7">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "border-[#16A6B5] bg-white shadow-lg shadow-[#1689B2]/8"
                      : "border-gray-200/80 bg-white/85 hover:border-[#16A6B5]/40 hover:bg-white"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span
                      className={`text-sm font-extrabold transition-colors sm:text-base ${
                        isOpen ? "text-[#1689B2]" : "text-[#0B1528]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                        isOpen
                          ? "bg-[#16A6B5]/12 text-[#1689B2]"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-gray-100 px-5 pb-5 pt-3.5 text-xs leading-relaxed text-[#4B5563] sm:px-6 sm:text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;