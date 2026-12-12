import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Microscope,
  GraduationCap,
  Building2,
} from "lucide-react";

import logo from "../assets/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef(null);
  const { pathname } = useLocation();

  const mainLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Features", path: "/features" },
  ];

  const solutionLinks = [
    {
      name: "For Researchers",
      path: "/researchers",
      desc: "Accelerate literature discovery & citations",
      icon: Microscope,
    },
    {
      name: "For Universities",
      path: "/universities",
      desc: "Empower labs, faculty & campus research",
      icon: GraduationCap,
    },
    {
      name: "For Companies",
      path: "/companies",
      desc: "Streamline R&D workflows at scale",
      icon: Building2,
    },
  ];

  const trailingLinks = [
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  const isSolutionActive = solutionLinks.some(
    (item) => item.path === pathname
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setIsSolutionsOpen(false);
    setIsMobileSolutionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsSolutionsOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsSolutionsOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center justify-center whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-[#16A6B5]/10 text-[#16A6B5]"
        : "text-[#111827] hover:bg-gray-50 hover:text-[#16A6B5]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? "bg-teal-50 text-[#16A6B5]"
        : "text-[#111827] hover:bg-gray-50 hover:text-[#16A6B5]"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-gray-200/80 bg-white/95 shadow-md backdrop-blur-md"
          : "border-b border-gray-100 bg-white"
      }`}
    >
      <div className="mx-auto flex h-[80px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* LOGO */}
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="RescholRabbit Logo"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="hidden flex-1 items-center justify-center gap-1 lg:flex"
          aria-label="Main Navigation"
        >
          {mainLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}

          {/* SOLUTIONS DROPDOWN */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setIsSolutionsOpen(true)}
            onMouseLeave={() => setIsSolutionsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsSolutionsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isSolutionActive || isSolutionsOpen
                  ? "bg-[#16A6B5]/10 text-[#16A6B5]"
                  : "text-[#111827] hover:bg-gray-50 hover:text-[#16A6B5]"
              }`}
              aria-expanded={isSolutionsOpen}
              aria-haspopup="menu"
            >
              Solutions
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isSolutionsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* DROPDOWN PANEL */}
            <div
              role="menu"
              className={`absolute left-0 top-full z-50 w-[300px] pt-2.5 transition-all duration-200 ${
                isSolutionsOpen
                  ? "visible translate-y-0 opacity-100"
                  : "pointer-events-none invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-gray-100 bg-white p-2.5 shadow-xl ring-1 ring-black/5">
                {solutionLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      role="menuitem"
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl p-3 transition ${
                          isActive ? "bg-teal-50" : "hover:bg-gray-50"
                        }`
                      }
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#16A6B5]/10 text-[#1689B2] transition group-hover:bg-[#1689B2] group-hover:text-white">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#111827] group-hover:text-[#1689B2]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {item.desc}
                        </p>
                      </div>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </div>

          {trailingLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={navLinkClass}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP LOGIN */}
        <div className="hidden shrink-0 lg:block">
          <a
            href="https://app.rescolrabbit.com"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            Login
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-lg p-2 text-[#111827] transition hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          isOpen
            ? "max-h-[650px] opacity-100 shadow-lg"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-[1200px] flex-col gap-1.5 px-5 py-5">
          {mainLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={mobileLinkClass}
            >
              {link.name}
            </NavLink>
          ))}

          {/* MOBILE SOLUTIONS */}
          <div>
            <button
              type="button"
              onClick={() => setIsMobileSolutionsOpen((prev) => !prev)}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isSolutionActive
                  ? "bg-teal-50 text-[#16A6B5]"
                  : "text-[#111827] hover:bg-gray-50"
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                size={17}
                className={`transition-transform duration-200 ${
                  isMobileSolutionsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isMobileSolutionsOpen && (
              <div className="ml-4 mt-1.5 flex flex-col gap-1 border-l-2 border-teal-200 pl-3">
                {solutionLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                          isActive
                            ? "bg-teal-50 text-[#16A6B5]"
                            : "text-gray-700 hover:bg-teal-50 hover:text-[#16A6B5]"
                        }`
                      }
                    >
                      <Icon size={17} className="text-[#1689B2]" />
                      {item.name}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>

          {trailingLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={mobileLinkClass}
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href="https://app.rescolrabbit.com"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1689B2] to-[#16A6B5] px-6 py-3 text-sm font-bold text-white shadow-sm"
          >
            Login
            <ArrowRight size={17} />
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;