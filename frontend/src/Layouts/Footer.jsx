import { Link } from "react-router-dom";
import {
  ChevronRight,
  Microscope,
  GraduationCap,
  Building2,
  FileText,
  PlayCircle,
  HelpCircle,
  ExternalLink,
  BookOpen,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import logo from "../assets/logo.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Features", path: "/features" },
    { name: "Solutions", path: "/researchers", hasArrow: true },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  const researchSolutions = [
    { name: "For Researchers", path: "/researchers", icon: Microscope },
    { name: "For Universities", path: "/universities", icon: GraduationCap },
    { name: "For Companies", path: "/companies", icon: Building2 },
  ];

  const resources = [
    { name: "Platform Features", path: "/features", icon: FileText },
    { name: "How It Works", path: "/about", icon: PlayCircle },
    { name: "Help & Support", path: "/contact", icon: HelpCircle },
    {
      name: "Launch Workspace",
      href: "https://app.rescolrabbit.com",
      icon: ExternalLink,
    },
    { name: "Research Guides", path: "/blogs", icon: BookOpen },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: "https://x.com",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://youtube.com",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.117C19.532 3.57 12 3.57 12 3.57s-7.532 0-9.391.499A2.994 2.994 0 0 0 .502 6.186C0 8.057 0 12 0 12s0 3.943.502 5.814a2.994 2.994 0 0 0 2.107 2.117c1.859.499 9.391.499 9.391.499s7.532 0 9.391-.499a2.994 2.994 0 0 0 2.107-2.117C24 15.943 24 12 24 12s0-3.943-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.51v-1.78c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.61 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.03 10.03 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.9c0 .28.19.61.73.51A10.502 10.502 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#F1FAFC] via-[#F7FCFD] to-white pt-14">
      {/* Top Soft Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-0 h-14 w-full sm:h-20"
      >
        <path
          fill="#E0F3F8"
          fillOpacity="0.65"
          d="M0,36 C280,82 540,4 860,42 C1120,72 1300,20 1440,36 L1440,0 L0,0 Z"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand + Tagline + Social Icons */}
          <div className="sm:col-span-2 lg:col-span-3">
            <Link to="/" onClick={scrollToTop} className="inline-flex items-center">
              <img
                src={logo}
                alt="RescholRabbit Logo"
                className="h-10 w-auto object-contain sm:h-11"
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4B5563]">
              A complete research workspace to write, organize, verify, and
              collaborate on your research.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200/90 bg-white text-[#0B1528] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16A6B5] hover:text-[#1689B2] hover:shadow-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#0B1528]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={scrollToTop}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#1689B2]"
                  >
                    <span>{link.name}</span>
                    {link.hasArrow && (
                      <ChevronRight size={14} className="text-gray-400" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Research Solutions */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#0B1528]">
              Research Solutions
            </h3>
            <ul className="mt-4 space-y-3">
              {researchSolutions.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={scrollToTop}
                      className="group flex items-center gap-3 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#1689B2]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#16A6B5]/12 text-[#16A6B5] transition-colors group-hover:bg-[#1689B2] group-hover:text-white">
                        <Icon size={16} />
                      </span>
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#0B1528]">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {resources.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-2.5 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#1689B2]"
                      >
                        <Icon
                          size={16}
                          className="shrink-0 text-[#16A6B5] transition-transform duration-200 group-hover:scale-110"
                        />
                        <span>{item.name}</span>
                      </a>
                    ) : (
                      <Link
                        to={item.path}
                        onClick={scrollToTop}
                        className="group flex items-center gap-2.5 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#1689B2]"
                      >
                        <Icon
                          size={16}
                          className="shrink-0 text-[#16A6B5] transition-transform duration-200 group-hover:scale-110"
                        />
                        <span>{item.name}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold text-[#0B1528]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm font-medium text-[#4B5563]">
              <li>
                <a
                  href="mailto:hello@rescholrabbit.com"
                  className="flex items-center gap-3 transition-colors hover:text-[#1689B2]"
                >
                  <Mail size={17} className="shrink-0 text-[#16A6B5]" />
                  <span>hello@rescholrabbit.com</span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 transition-colors hover:text-[#1689B2]"
                >
                  <Phone size={17} className="shrink-0 text-[#16A6B5]" />
                  <span>+91 98765 43210</span>
                </a>
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={17} className="shrink-0 text-[#16A6B5]" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200/80 py-6 text-xs font-medium text-[#4B5563] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} RescholRabbit. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/privacy-policy"
              onClick={scrollToTop}
              className="transition-colors hover:text-[#1689B2]"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-300">|</span>
            <Link
              to="/terms-of-service"
              onClick={scrollToTop}
              className="transition-colors hover:text-[#1689B2]"
            >
              Terms of Service
            </Link>
            <span className="text-gray-300">|</span>
            <Link
              to="/cookie-policy"
              onClick={scrollToTop}
              className="transition-colors hover:text-[#1689B2]"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;