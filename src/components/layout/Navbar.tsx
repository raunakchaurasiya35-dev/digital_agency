"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT US", href: "/about" },
  { name: "SERVICES", href: "/services" },
  { name: "BLOG", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
          : "bg-white/75 backdrop-blur-md border-b border-slate-200/40"
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between"
      >
        {/* Left: Big Visible Logo + Nav Links */}
        <div className="flex items-center gap-10 lg:gap-14">
          <Link
            href="/"
            aria-label="Yash Digital Agency Home"
            className="flex items-center shrink-0 py-1 group"
          >
            <Image
              src="/logo.png"
              alt="Yash Digital Agency Logo"
              width={220}
              height={80}
              priority
              quality={100}
              className="h-12 sm:h-14 w-auto max-w-[170px] sm:max-w-[210px] object-contain object-left select-none group-hover:scale-105 transition-transform duration-200"
            />
          </Link>

          <ul className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${
                      isActive
                        ? "text-[#EF2326]"
                        : "text-slate-700 hover:text-[#EF2326]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Red Contact Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_20px_rgba(239,35,38,0.28)] group"
          >
            <span>Contact Us</span>
            <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 rounded-full bg-slate-100 border border-slate-200 text-slate-900 hover:bg-slate-200 transition-colors"
          >
            {mobileMenuOpen ? (
              <FiX className="text-xl" />
            ) : (
              <FiMenu className="text-xl" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 pt-3 pb-7 space-y-4 shadow-xl">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2.5 text-sm font-semibold tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? "text-[#EF2326]"
                        : "text-slate-800 hover:text-[#EF2326]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2.5 w-full py-3 rounded-full bg-[#EF2326] text-white text-sm font-semibold shadow-md"
          >
            <span>Contact Us</span>
            <FiArrowRight />
          </Link>
        </div>
      )}
    </header>
  );
}