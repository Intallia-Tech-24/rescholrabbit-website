import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileText,
  BarChart3,
  Share2,
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  BookOpen,
  Quote,
  Users,
  Bell,
  User,
  Microscope,
  FlaskConical,
} from "lucide-react";

const HeroSection = () => {
  const sidebarItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "My Projects", icon: FolderKanban, active: false },
    { name: "Write with AI", icon: Sparkles, active: false },
    { name: "References", icon: BookOpen, active: false },
    { name: "Citations", icon: Quote, active: false },
    { name: "Team", icon: Users, active: false },
  ];

  const stats = [
    { label: "Projects", value: "12", icon: FolderKanban },
    { label: "Citations", value: "86", icon: FileText },
    { label: "Team Members", value: "4", icon: Users },
  ];

  const recentProjects = [
    {
      title: "AI in Healthcare",
      status: "In Progress",
      badgeClass: "bg-sky-50 text-[#1689B2] border-sky-200",
    },
    {
      title: "Sustainable Energy",
      status: "Review",
      badgeClass: "bg-amber-50 text-amber-600 border-amber-200",
    },
    {
      title: "Drug Discovery with ML",
      status: "Completed",
      badgeClass: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F6FBFD] to-[#E6F6FA]">
      {/* Soft Background Decorative Blobs & Waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-[#16A6B5]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-[380px] w-[380px] rounded-full bg-[#1689B2]/10 blur-3xl"
      />

      {/* Bottom Organic Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-24 w-full sm:h-32"
      >
        <path
          fill="#D9F1F6"
          fillOpacity="0.55"
          d="M0,96 C240,145 480,35 720,85 C960,135 1200,55 1440,95 L1440,160 L0,160 Z"
        />
        <path
          fill="#FFFFFF"
          fillOpacity="0.65"
          d="M0,128 C320,80 640,155 960,110 C1200,76 1350,115 1440,125 L1440,160 L0,160 Z"
        />
      </svg>

      {/* Main Content Container (max-w-1200px matching Header) */}
      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-28 lg:pt-20">
        {/* LEFT COLUMN: Headline + Copy + CTA */}
        <div className="text-center lg:col-span-5 lg:text-left">
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0B1528] sm:text-5xl lg:text-[52px]">
            Research Meets
            <span className="mt-1 block bg-gradient-to-r from-[#1689B2] to-[#16A6B5] bg-clip-text text-transparent">
              Real Business.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-base font-medium leading-relaxed text-[#4B5563] sm:text-lg lg:mx-0">
            Write and verify your research in one workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="https://app.rescolrabbit.com"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-[#1689B2]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1689B2]/35"
            >
              Get Started
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <Link
              to="/features"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#111827] backdrop-blur-sm transition hover:border-[#16A6B5] hover:text-[#1689B2]"
            >
              Explore Features
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: Dashboard Laptop Mockup + Floating Icons */}
        <div className="relative mx-auto w-full max-w-[640px] lg:col-span-7">
          {/* Top Floating Icon Arc */}
          <div className="relative mx-auto mb-4 flex max-w-[360px] items-center justify-between px-4 sm:mb-6">
            {/* Dashed Curve Connector */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 60"
              className="pointer-events-none absolute left-6 right-6 top-3 -z-0 h-12 w-[calc(100%-3rem)]"
            >
              <path
                d="M 10 45 Q 160 -15 310 45"
                fill="none"
                stroke="#93D5DF"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
            </svg>

            {/* Badge 1 */}
            <div className="relative z-10 mt-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white text-[#16A6B5] shadow-lg shadow-sky-900/10 sm:h-14 sm:w-14">
              <FileText size={24} />
            </div>

            {/* Badge 2 (Center Elevated) */}
            <div className="relative z-10 -mt-2 flex h-13 w-13 items-center justify-center rounded-2xl border border-white/80 bg-white text-[#16A6B5] shadow-lg shadow-sky-900/10 sm:h-15 sm:w-15">
              <BarChart3 size={26} />
            </div>

            {/* Badge 3 */}
            <div className="relative z-10 mt-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white text-[#16A6B5] shadow-lg shadow-sky-900/10 sm:h-14 sm:w-14">
              <Share2 size={24} />
            </div>
          </div>

          {/* Laptop Frame */}
          <div className="relative mx-auto w-full max-w-[540px]">
            {/* Screen Bezel */}
            <div className="rounded-t-2xl border-[6px] border-[#1E293B] bg-white shadow-2xl shadow-slate-900/15">
              {/* App Window */}
              <div className="grid min-h-[270px] grid-cols-12 overflow-hidden rounded-lg bg-[#F8FAFC] sm:min-h-[300px]">
                {/* App Sidebar */}
                <div className="col-span-4 bg-gradient-to-b from-[#16A6B5] to-[#1689B2] p-3 text-white sm:p-4">
                  <div className="mb-4 flex items-center gap-1.5 text-xs font-extrabold tracking-tight sm:text-sm">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-white text-[10px] font-black text-[#1689B2]">
                      R
                    </span>
                    rescholrabbit
                  </div>

                  <div className="space-y-1">
                    {sidebarItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.name}
                          className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px] font-medium sm:text-[11px] ${
                            item.active
                              ? "bg-white/20 font-bold text-white shadow-xs"
                              : "text-white/80"
                          }`}
                        >
                          <Icon size={12} className="shrink-0" />
                          <span className="truncate">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* App Main Content */}
                <div className="col-span-8 p-3 sm:p-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-end gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-gray-500 shadow-xs">
                      <Bell size={12} />
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1689B2]/15 text-[#1689B2]">
                      <User size={12} />
                    </span>
                  </div>

                  {/* Greeting */}
                  <div className="mt-1">
                    <h2 className="text-xs font-extrabold text-[#0B1528] sm:text-sm">
                      Welcome back, Researcher! 👋
                    </h2>
                    <p className="text-[10px] text-gray-500">
                      Turn your research into real-world impact.
                    </p>
                  </div>

                  {/* Stats Row */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {stats.map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <div
                          key={stat.label}
                          className="rounded-lg border border-gray-100 bg-white p-2 shadow-xs"
                        >
                          <div className="flex items-center gap-1 text-[#1689B2]">
                            <Icon size={11} />
                            <span className="text-xs font-extrabold text-[#0B1528] sm:text-sm">
                              {stat.value}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-[9px] font-medium text-gray-500">
                            {stat.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Recent Projects */}
                  <div className="mt-3">
                    <p className="mb-1.5 text-[10px] font-bold text-[#0B1528] sm:text-[11px]">
                      Recent Projects
                    </p>
                    <div className="space-y-1.5">
                      {recentProjects.map((proj) => (
                        <div
                          key={proj.title}
                          className="flex items-center justify-between rounded-lg border border-gray-100 bg-white px-2.5 py-1.5 shadow-xs"
                        >
                          <span className="truncate text-[10px] font-semibold text-gray-700">
                            {proj.title}
                          </span>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[8px] font-bold sm:text-[9px] ${proj.badgeClass}`}
                          >
                            {proj.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Metallic Base */}
            <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl bg-gradient-to-r from-slate-300 via-slate-100 to-slate-300 shadow-md">
              <div className="mx-auto h-1 w-16 rounded-b-md bg-slate-400/60" />
            </div>
          </div>

          {/* Floating Accent Card: Left Books & Flask */}
          <div className="mt-4 hidden items-center gap-2.5 rounded-2xl border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-sky-900/10 backdrop-blur-sm sm:absolute sm:-bottom-5 sm:-left-4 sm:mt-0 sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#16A6B5]">
              <FlaskConical size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0B1528]">
                Verified Citations
              </p>
              <p className="text-[11px] text-gray-500">
                Research Methods & Papers
              </p>
            </div>
          </div>

          {/* Floating Accent Card: Right Research Paper / Microscope */}
          <div className="mt-3 hidden items-center gap-2.5 rounded-2xl border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-sky-900/10 backdrop-blur-sm sm:absolute sm:-bottom-4 sm:-right-3 sm:mt-0 sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#1689B2]">
              <Microscope size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0B1528]">
                AI Verification
              </p>
              <p className="text-[11px] text-gray-500">
                Lab to Market Insights
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;