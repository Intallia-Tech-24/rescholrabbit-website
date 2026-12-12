import { Target, Compass } from "lucide-react";

const MissionVision = () => {
  const cards = [
    {
      label: "Our Mission",
      title: "Connected & Impactful Research",
      description:
        "To make research more organized, accessible, transparent, and impactful by bringing essential research workflows into one connected workspace.",
      icon: Target,
    },
    {
      label: "Our Vision",
      title: "Academia & Industry Together",
      description:
        "To build a connected research ecosystem where academic expertise and industry innovation work together to solve meaningful real-world problems.",
      icon: Compass,
    },
  ];

  return (
    <section className="bg-[#F7FBFD] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
            Mission &amp; Vision
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Driven by Purpose.{" "}
            <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Built for Progress.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.label}
                className="group relative h-full overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16A6B5]/40 hover:shadow-xl hover:shadow-[#1689B2]/10 sm:p-10"
              >
                {/* Top Teal Accent Bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1689B2] to-[#16A6B5]"
                />

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white shadow-md shadow-[#1689B2]/20 transition-transform duration-300 group-hover:scale-105">
                    <Icon size={26} />
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#16A6B5]">
                      {card.label}
                    </span>

                    <h3 className="text-xl font-extrabold text-[#111827]">
                      {card.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#64748B]">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;