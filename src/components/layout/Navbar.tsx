"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT US", href: "/about" },
  { name: "SERVICES", href: "/services" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-[72px] flex items-center justify-between"
      >
        {/* Left: Brand Logo + Navigation Links */}
        <div className="flex items-center gap-12 lg:gap-16">
          <Link
            href="/"
            aria-label="Yash Digital Agency Home"
            className="flex items-center gap-2.5 group"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="group-hover:scale-105 transition-transform"
              aria-hidden="true"
            >
              <path
                d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
                stroke="white"
                strokeWidth="2.2"
              />
              <path d="M16 9L23 16L16 23L9 16L16 9Z" fill="white" />
            </svg>
            <span className="text-white font-bold text-sm sm:text-base tracking-[0.18em] uppercase">
              YASH
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-[11px] lg:text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200 ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Orange Contact Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-between gap-5 px-5 py-2 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs font-semibold transition-all duration-200 shadow-[0_6px_24px_rgba(255,77,21,0.35)] group"
          >
            <span>Contact</span>
            <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-full bg-black/50 border border-white/20 text-white hover:bg-white/15 transition-colors"
          >
            {mobileMenuOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 px-6 pt-3 pb-7 space-y-4">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-sm font-medium tracking-[0.14em] uppercase text-white/90 hover:text-[#FF4D15] transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2.5 w-full py-3 rounded-full bg-[#FF4D15] text-white text-sm font-semibold"
          >
            <span>Contact</span>
            <FiArrowRight />
          </Link>
        </div>
      )}
    </header>
  );
}