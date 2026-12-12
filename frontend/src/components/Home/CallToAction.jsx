import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

const CallToAction = () => {
  const highlights = [
    "Unified research workspace",
    "AI writing & DOI verification",
    "Built for scholars, labs & R&D teams",
  ];

  return (
    <section className="relative bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1528] via-[#10324D] to-[#1689B2] px-6 py-14 text-center shadow-2xl shadow-sky-950/15 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#16A6B5]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#1689B2]/35 blur-3xl"
          />

          {/* Subtle Decorative Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-28 w-full opacity-15"
          >
            <path
              fill="#FFFFFF"
              d="M0,96 C260,150 520,30 820,95 C1010,135 1120,85 1200,70 L1200,180 L0,180 Z"
            />
          </svg>

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#9EE8F0] backdrop-blur-xs">
              <Sparkles size={14} />
              Start Your Next Breakthrough
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Ready to Transform Your{" "}
              <span className="bg-gradient-to-r from-[#67E8F9] to-[#A5F3FC] bg-clip-text text-transparent">
                Research Journey?
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sky-100/90 sm:text-base">
              Write faster, verify every reference, and collaborate seamlessly
              from your first literature search to final publication or
              real-world deployment.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://app.rescolrabbit.com"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#16A6B5] to-[#1EC3D3] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
              >
                Get Started
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <Link
                to="/features"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/20 sm:w-auto"
              >
                Explore RescholRabbit
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-sky-100/85">
              {highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#67E8F9]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;