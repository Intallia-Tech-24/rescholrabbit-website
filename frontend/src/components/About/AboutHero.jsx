import { Link } from "react-router-dom";
import {
  ArrowRight,
  Microscope,
  GraduationCap,
  Building2,
  FileCheck2,
  BookOpen,
} from "lucide-react";

const DefaultHeroVisual = () => (
  <div className="relative overflow-hidden rounded-3xl border border-[#16A6B5]/20 bg-gradient-to-br from-[#F2FAFC] via-[#E6F6FA] to-[#D6EFF5] p-6 shadow-xl shadow-sky-950/8 sm:p-8">

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#16A6B5]/15 blur-2xl"
    />

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#1689B2]/15 blur-2xl"
    />

    <div className="relative space-y-4">

      <div className="flex items-center justify-between rounded-2xl border border-white/90 bg-white/95 px-4 py-3 shadow-sm">
        <span className="text-xs font-extrabold tracking-wide text-[#111827]">
          Connected Research Ecosystem
        </span>

        <span className="rounded-full bg-[#16A6B5]/12 px-3 py-1 text-[11px] font-bold text-[#1689B2]">
          Research Meets Real Business.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Researchers", icon: Microscope, sub: "Write & Verify" },
          { label: "Universities", icon: GraduationCap, sub: "Supervise & Guide" },
          { label: "Businesses", icon: Building2, sub: "Solve & Deploy" },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-white/90 bg-white p-4 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1689B2] to-[#16A6B5] text-white shadow-sm">
                <Icon size={20} />
              </div>

              <p className="mt-3 text-sm font-extrabold text-[#111827]">
                {item.label}
              </p>

              <p className="mt-0.5 text-xs text-[#64748B]">
                {item.sub}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3">

        <div className="flex items-center gap-3 rounded-2xl border border-white/90 bg-white/95 p-3.5 shadow-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#16A6B5]/12 text-[#1689B2]">
            <BookOpen size={18} />
          </div>

          <div>
            <p className="text-xs font-bold text-[#111827]">
              Structured Workflow
            </p>
            <p className="text-[11px] text-[#64748B]">
              Sources & manuscripts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/90 bg-white/95 p-3.5 shadow-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#16A6B5]/12 text-[#1689B2]">
            <FileCheck2 size={18} />
          </div>

          <div>
            <p className="text-xs font-bold text-[#111827]">
              Verified Integrity
            </p>
            <p className="text-[11px] text-[#64748B]">
              Citations & references
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>
);

const AboutHero = ({ heroImage = null }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F6FBFD] to-[#EAF7FA] py-16 sm:py-20 lg:py-24">

      {/* Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-24 h-[460px] w-[460px] rounded-full bg-[#16A6B5]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[360px] w-[360px] rounded-full bg-[#1689B2]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">

          {/* Left Content */}
          <div className="text-center lg:col-span-6 lg:text-left">

            <span className="inline-flex items-center rounded-full border border-[#16A6B5]/25 bg-[#16A6B5]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1689B2]">
              About RescholRabbit
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl lg:text-[46px]">
              Empowering Research.{" "}
              <span className="text-[#1689B2]">
                Connecting Ideas.
              </span>{" "}
              <span className="bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
                Creating Impact.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#64748B] lg:mx-0">
              RescholRabbit brings researchers, universities, and businesses
              together in one connected research ecosystem. We simplify research
              workflows, strengthen research integrity, and transform academic
              knowledge into real-world impact.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">

              <Link
                to="/features"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#1689B2]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
              >
                Explore Our Platform

                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#1689B2]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#1689B2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16A6B5] hover:bg-[#F4FAFC] sm:w-auto"
              >
                Contact Us
              </Link>

            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-6">

            {heroImage ? (
              <div className="overflow-hidden rounded-3xl border border-white/80 bg-white p-2 shadow-2xl shadow-sky-950/10">

                <img
                  src={heroImage}
                  alt="Researchers collaborating in a modern research workspace"
                  className="h-[340px] w-full rounded-2xl object-cover sm:h-[410px]"
                />

              </div>
            ) : (
              <DefaultHeroVisual />
            )}

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutHero;