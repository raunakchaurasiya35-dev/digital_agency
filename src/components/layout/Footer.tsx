"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiArrowUpRight,
  FiArrowUp,
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

const serviceLinks = [
  { name: "Video Editing & 4K Reels", href: "/services#video-editing" },
  { name: "Graphic Design & Branding", href: "/services#graphic-designing" },
  { name: "Next.js & MERN Software", href: "/services#software-development" },
  { name: "100% Technical SEO & AEO", href: "/services#digital-marketing" },
  { name: "Google & Meta Paid Ads", href: "/services#paid-advertising" },
  { name: "Social Media Management", href: "/services#social-media-management" },
];

const companyLinks = [
  { name: "Home", href: "/" },
  { name: "About Yash Digital", href: "/about" },
  { name: "All Services", href: "/services" },
  { name: "Selected Works", href: "/#our-works" },
  { name: "Client Reviews", href: "/#testimonials" },
  { name: "FAQs", href: "/#faq" },
  { name: "Contact Us", href: "/contact" },
];

const agencyStack = [
  "Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "Next.js",
  "React & MERN",
  "TypeScript",
  "Technical SEO",
  "Figma",
  "Meta & Google Ads",
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: FaInstagram,
    hoverClass: "hover:bg-[#E1306C] hover:border-[#E1306C]",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: FaFacebookF,
    hoverClass: "hover:bg-[#1877F2] hover:border-[#1877F2]",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: FaLinkedinIn,
    hoverClass: "hover:bg-[#0A66C2] hover:border-[#0A66C2]",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: FaYoutube,
    hoverClass: "hover:bg-[#FF0000] hover:border-[#FF0000]",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/918874984672?text=Hi%20Yash%20Digital!%20I%20would%20like%20to%20discuss%20a%20project.",
    icon: FaWhatsapp,
    hoverClass: "hover:bg-[#25D366] hover:border-[#25D366]",
  },
];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      "Hi Yash Digital! I want to discuss a project for my brand."
    );

  return (
    <footer
      aria-label="Yash Digital Agency Footer"
      className="relative w-full bg-[#0B1120] text-white border-t border-slate-800 overflow-hidden"
    >
      {/* Top Signature Vibrant Red Accent Hairline */}
      <div
        aria-hidden="true"
        className="w-full h-1 bg-gradient-to-r from-[#EF2326] via-orange-500 to-[#EF2326]"
      />

      {/* Subtle Architectural Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_55%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* =========================================================
            TIER 1: EXECUTIVE TOP BRAND & ACTION BAR
        ========================================================= */}
        <div className="py-8 sm:py-10 border-b border-slate-800/90 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              href="/"
              aria-label="Yash Digital Agency Home"
              className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl w-fit shrink-0 shadow-sm hover:scale-[1.02] transition-transform"
            >
              <Image
                src="/logo.png"
                alt="Yash Digital Agency Logo"
                width={180}
                height={60}
                className="h-10 sm:h-11 w-auto max-w-[165px] object-contain select-none"
              />
            </Link>

            <div className="sm:border-l sm:border-slate-800 sm:pl-6">
              <p className="text-sm sm:text-base font-bold text-white">
                Creative Production · Next.js Engineering · 100% Technical SEO
              </p>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
                Accepting new projects &amp; monthly growth retainers
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800/90 hover:bg-[#25D366] border border-slate-700 hover:border-[#25D366] text-white text-xs sm:text-sm font-semibold transition-all duration-200"
            >
              <FaWhatsapp className="text-base" />
              <span>WhatsApp Direct</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_22px_rgba(239,35,38,0.32)] group"
            >
              <span>Start a Project</span>
              <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* =========================================================
            TIER 2: ASYMMETRIC 12-COLUMN MAIN DIRECTORY
        ========================================================= */}
        <div className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 (4 cols): Agency Overview, Stack Chips & Official Social Icons */}
          <div className="lg:col-span-4 space-y-6">
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Founded by{" "}
              <strong className="text-white font-semibold">Yash Tripathi</strong>
              , Yash Digital helps ambitious brands grow with high-retention 4K
              video editing, luxury graphic design, custom Next.js &amp; MERN
              software, and measurable SEO funnels.
            </p>

            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-slate-500 mb-3">
                Core Tech &amp; Production Stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {agencyStack.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-medium text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Official Social Media Brand Icons */}
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-slate-500 mb-3">
                Connect Online
              </p>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Yash Digital on ${social.name}`}
                      className={`w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 ${social.hoverClass}`}
                    >
                      <Icon className="text-[17px]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2 (2 cols): Core Services */}
          <nav
            aria-label="Footer Services Navigation"
            className="lg:col-span-2"
          >
            <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF2326]" />
              Services
            </h2>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-slate-400 hover:text-white transition-colors"
                  >
                    <span className="w-0 group-hover:w-2 h-[1.5px] bg-[#EF2326] transition-all duration-200" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3 (2 cols): Agency & Quick Links */}
          <nav
            aria-label="Footer Company Navigation"
            className="lg:col-span-2"
          >
            <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF2326]" />
              Agency
            </h2>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-slate-400 hover:text-white transition-colors"
                  >
                    <span className="w-0 group-hover:w-2 h-[1.5px] bg-[#EF2326] transition-all duration-200" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4 (4 cols): Unified Direct Founder Desk Panel */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#0F172A] border border-slate-800/90 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">
                  Direct Founder Desk
                </h2>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                  <FiCheckCircle className="text-xs" /> Fast Reply
                </span>
              </div>

              {/* Direct Phone Lines */}
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#EF2326]/15 border border-[#EF2326]/30 text-[#EF2326] flex items-center justify-center shrink-0 mt-0.5">
                  <FiPhone className="text-sm" />
                </span>
                <div className="text-xs sm:text-[13px]">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Call / WhatsApp
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-white">
                    <a
                      href="tel:+918874984672"
                      className="hover:text-[#EF2326] transition-colors"
                    >
                      +91 88749 84672
                    </a>
                    <span className="text-slate-600">•</span>
                    <a
                      href="tel:+916394144248"
                      className="text-slate-300 hover:text-[#EF2326] transition-colors"
                    >
                      +91 63941 44248
                    </a>
                  </div>
                </div>
              </div>

              {/* Official Emails */}
              <div className="flex items-start gap-3 pt-3 border-t border-slate-800/80">
                <span className="w-8 h-8 rounded-lg bg-[#EF2326]/15 border border-[#EF2326]/30 text-[#EF2326] flex items-center justify-center shrink-0 mt-0.5">
                  <FiMail className="text-sm" />
                </span>
                <div className="text-xs sm:text-[13px] min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Email Inquiries
                  </p>
                  <div className="mt-0.5 flex flex-col gap-0.5">
                    <a
                      href="mailto:yashtripathi638@gmail.com"
                      className="font-semibold text-white hover:text-[#EF2326] transition-colors break-all"
                    >
                      yashtripathi638@gmail.com
                    </a>
                    <a
                      href="mailto:vanshtripathi014@gmail.com"
                      className="text-slate-400 hover:text-white transition-colors break-all"
                    >
                      vanshtripathi014@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Studio Office & Hours */}
              <div className="flex items-start gap-3 pt-3 border-t border-slate-800/80">
                <span className="w-8 h-8 rounded-lg bg-[#EF2326]/15 border border-[#EF2326]/30 text-[#EF2326] flex items-center justify-center shrink-0 mt-0.5">
                  <FiMapPin className="text-sm" />
                </span>
                <div className="text-xs sm:text-[13px]">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Studio Office
                  </p>
                  <address className="not-italic mt-0.5 font-medium text-slate-200 leading-snug">
                    Hari Om Apartment, Ranipur, Railway Colony
                  </address>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <FiClock className="text-[#EF2326]" /> Mon–Sat · 10 AM – 7
                      PM
                    </span>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Hari+Om+Apartment+Ranipur+Railway+Colony"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#EF2326] hover:text-white transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>Maps</span>
                      <FiArrowUpRight className="text-xs" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            TIER 3: CLEAN BOTTOM BAR & BACK-TO-TOP
        ========================================================= */}
        <div className="py-5 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            &copy; {year}{" "}
            <span className="text-white font-semibold">Yash Digital Agency</span>
            . All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/about"
              className="hover:text-white transition-colors"
            >
              About
            </Link>
            <Link
              href="/services"
              className="hover:text-white transition-colors"
            >
              Services
            </Link>
            <Link
              href="/contact"
              className="hover:text-white transition-colors"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-[#EF2326] border border-slate-800 hover:border-[#EF2326] text-slate-300 hover:text-white font-semibold transition-all cursor-pointer"
            >
              <span>Top</span>
              <FiArrowUp className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}