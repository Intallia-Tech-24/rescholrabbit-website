import {
  CheckCircle2,
  BookOpen,
  FolderKanban,
  ShieldCheck,
  Users,
} from "lucide-react";

// Replace with your asset in frontend/src/assets/about/
// import whoWeAreImg from "../assets/about/who-we-are.jpg";

const DefaultWorkspaceVisual = () => (
  <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-gradient-to-br from-[#F4FAFC] via-[#EAF7FA] to-[#DCF2F7] p-6 shadow-lg shadow-sky-950/5 sm:p-8">

    <div className="rounded-2xl border border-white/90 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2.5">

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white">
            <FolderKanban size={18} />
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#111827]">
              Unified Research Workspace
            </p>

            <p className="text-xs text-[#64748B]">
              Projects, manuscripts &amp; supervision
            </p>
          </div>

        </div>
      </div>

      <div className="mt-4 space-y-3">

        {[
          {
            icon: BookOpen,
            title: "Source & Literature Organization",
            text: "Collect papers, notes, and references in structured folders.",
          },
          {
            icon: ShieldCheck,
            title: "Reference & Draft Verification",
            text: "Audit citations and strengthen academic accuracy before review.",
          },
          {
            icon: Users,
            title: "Academic–Industry Supervision",
            text: "Enable university mentors and industry teams to track progress.",
          },
        ].map((row) => {
          const Icon = row.icon;

          return (
            <div
              key={row.title}
              className="flex items-start gap-3 rounded-xl border border-gray-100 bg-[#F9FCFD] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >

              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#16A6B5]/12 text-[#1689B2]">
                <Icon size={16} />
              </div>

              <div>
                <p className="text-xs font-bold text-[#111827] sm:text-sm">
                  {row.title}
                </p>

                <p className="mt-0.5 text-xs text-[#64748B]">
                  {row.text}
                </p>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  </div>
);

const WhoWeAre = ({ workspaceImage = null }) => {

  const highlights = [
    "Organize literature, notes, and sources in one structured library",
    "Develop chapters and manuscripts with guided workflows",
    "Verify citations and references with confidence",
    "Support university supervision and industry R&D collaboration",
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">

          {/* LEFT: Research Workspace Visual */}
          <div className="lg:col-span-6">

            {workspaceImage ? (
              <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white p-2 shadow-xl shadow-sky-950/8">

                <img
                  src={workspaceImage}
                  alt="RescholRabbit unified research workspace"
                  className="h-[340px] w-full rounded-2xl object-cover sm:h-[400px]"
                />

              </div>
            ) : (
              <DefaultWorkspaceVisual />
            )}

          </div>

          {/* RIGHT: Description */}
          <div className="lg:col-span-6">

            <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">

              Redefining the Way{" "}

              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Research Works.
              </span>

            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              RescholRabbit is a unified research workspace designed to help
              individual researchers organize sources, develop manuscripts,
              verify references, and manage research projects. We also help
              universities supervise research progress and connect academic
              expertise with industry challenges.
            </p>

            {/* Feature Highlights */}
            <ul className="mt-7 space-y-3.5">

              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">

                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-[#16A6B5]"
                  />

                  <span className="text-sm font-semibold text-[#111827]">
                    {item}
                  </span>

                </li>
              ))}

            </ul>

          </div>

        </div>

      </div>

    </section>
  );
};

export default WhoWeAre;