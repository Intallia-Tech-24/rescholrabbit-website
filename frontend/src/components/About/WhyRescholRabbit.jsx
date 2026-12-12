import { Layers, Sparkles, ShieldCheck, Network } from "lucide-react";

const WhyRescholRabbit = () => {
  const pillars = [
    {
      title: "Unified Research Workspace",
      description:
        "Manage research projects, literature, chapters, and manuscripts in one place.",
      icon: Layers,
    },
    {
      title: "AI-Assisted Research",
      description:
        "Support research writing and productivity with AI-assisted tools.",
      icon: Sparkles,
    },
    {
      title: "Research Integrity",
      description:
        "Check writing, verify citations, and identify references that need further review.",
      icon: ShieldCheck,
    },
    {
      title: "Industry Collaboration",
      description:
        "Connect university researchers with practical industry research problems.",
      icon: Network,
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            What Makes Us Different
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Why{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              RescholRabbit?
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
            Designed from the ground up to replace fragmented tools with one
            structured, verifiable research environment.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-[#F9FCFD] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1689B2]/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16A6B5]/12 text-[#1689B2] transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-[#1689B2] group-hover:to-[#16A6B5] group-hover:text-white">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-[#111827] transition-colors group-hover:text-[#1689B2]">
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
  );
};

export default WhyRescholRabbit;