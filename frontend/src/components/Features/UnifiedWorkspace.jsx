import {
  FolderKanban,
  LayoutDashboard,
  BookOpen,
  FileText,
  Layers,
  Activity,
  CheckCircle2,
} from "lucide-react";

const UnifiedWorkspace = () => {
  const workspaceFeatures = [
    {
      step: "01",
      title: "Research Project Management",
      description:
        "Create dedicated workspaces for every study, thesis, or R&D initiative with clear timelines, tasks, and deliverables.",
      points: [
        "Structured project folders & scopes",
        "Task & milestone ownership",
      ],
      icon: FolderKanban,
    },
    {
      step: "02",
      title: "Centralized Research Dashboard",
      description:
        "View active manuscripts, saved sources, review notes, and upcoming deadlines together from one clean command center.",
      points: [
        "Single view of active projects",
        "Quick access to recent drafts",
      ],
      icon: LayoutDashboard,
    },
    {
      step: "03",
      title: "Literature Organization",
      description:
        "Collect research papers, categorize sources by theme, and keep key readings easily searchable whenever you write.",
      points: [
        "Topic-based source collections",
        "Fast retrieval across saved papers",
      ],
      icon: BookOpen,
    },
    {
      step: "04",
      title: "Research Notes Management",
      description:
        "Capture reading insights, hypotheses, and methodology observations directly alongside their linked reference sources.",
      points: [
        "Source-linked reading notes",
        "Structured idea & quote capture",
      ],
      icon: FileText,
    },
    {
      step: "05",
      title: "Chapter & Manuscript Organization",
      description:
        "Break large papers, theses, or dissertations into clean chapters and sections that stay organized from outline to final draft.",
      points: [
        "Drag-free section & chapter outline",
        "Consistent document hierarchy",
      ],
      icon: Layers,
    },
    {
      step: "06",
      title: "Research Progress Tracking",
      description:
        "Monitor drafting status, review stages, and milestone completion across individual studies or supervised teams.",
      points: [
        "Clear draft & review stage labels",
        "Supervisor & team visibility",
      ],
      icon: Activity,
    },
  ];

  return (
    <section id="features-list" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            Unified Research Workspace
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Every Research Resource{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Managed in One Place.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
            Replace scattered folders, disconnected docs, and messy notes with a
            single connected workspace built specifically for structured
            research.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workspaceFeatures.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group flex flex-col rounded-2xl border border-gray-100 bg-[#F9FCFD] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1689B2]/10 sm:p-7"
              >
                {/* Top Row: Icon + Number */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2] transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-[#1689B2] group-hover:to-[#16A6B5] group-hover:text-white group-hover:shadow-sm">
                    <Icon size={22} />
                  </div>

                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#16A6B5] ring-1 ring-gray-100">
                    {item.step}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-5 text-lg font-extrabold text-[#111827] transition-colors group-hover:text-[#1689B2]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>

                {/* Feature Points */}
                <ul className="mt-5 space-y-2 border-t border-gray-100 pt-4">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs font-semibold text-[#111827]"
                    >
                      <CheckCircle2
                        size={15}
                        className="shrink-0 text-[#16A6B5]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Bottom Connected Flow Bar */}
        <div className="mt-10 rounded-2xl border border-[#16A6B5]/20 bg-gradient-to-r from-[#F4FAFC] via-[#ECF8FB] to-[#F4FAFC] p-5 sm:p-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div>
              <p className="text-sm font-extrabold text-[#111827]">
                One Connected Flow — Zero Context Switching
              </p>
              <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                Keep your literature, notes, chapters, and project progress
                synchronized inside a single workspace.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {["Projects", "Dashboard", "Literature", "Notes", "Chapters", "Progress"].map(
                (pill) => (
                  <span
                    key={pill}
                    className="rounded-lg border border-[#16A6B5]/25 bg-white px-3 py-1.5 text-xs font-bold text-[#1689B2]"
                  >
                    {pill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnifiedWorkspace;