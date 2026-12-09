import Link from "next/link";
import {
  FiArrowUpRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiInstagram,
  FiLinkedin,
  FiYoutube,
  FiTwitter,
} from "react-icons/fi";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blog & Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
  { name: "Get a Quote", href: "/get-quote" },
];

const serviceLinks = [
  { name: "Video Editing & Reels", href: "/services/video-editing" },
  { name: "Graphic Designing", href: "/services/graphic-designing" },
  { name: "Software & Web Dev", href: "/services/software-development" },
  { name: "Digital Marketing & SEO", href: "/services/digital-marketing" },
  { name: "Social Media Management", href: "/services/social-media-management" },
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com", icon: FiInstagram },
  { name: "YouTube", href: "https://youtube.com", icon: FiYoutube },
  { name: "LinkedIn", href: "https://linkedin.com", icon: FiLinkedin },
  { name: "X (Twitter)", href: "https://x.com", icon: FiTwitter },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer
      aria-label="Site Footer"
      className="relative w-full bg-[#1b1516] text-stone-100 border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Warm Top Accent Line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF4D15]/70 to-transparent"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        {/* Top 12-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Column 1: Brand Identity & Socials */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link
              href="/"
              aria-label="Yash Digital Agency Home"
              className="flex items-center gap-2.5 group"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
                  stroke="#FF4D15"
                  strokeWidth="2.2"
                />
                <path d="M16 9L23 16L16 23L9 16L16 9Z" fill="white" />
              </svg>
              <span className="text-white font-bold text-base tracking-[0.2em] uppercase">
                YASH DIGITAL
              </span>
            </Link>

            <p className="mt-4 text-xs sm:text-sm text-stone-300 leading-relaxed max-w-sm">
              A full-service digital agency crafting high-retention video
              editing, luxury graphic design, custom Next.js software, and 100%
              Technical SEO engineered for real revenue growth.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Yash Digital on ${social.name}`}
                    className="w-10 h-10 rounded-full bg-[#261e20] border border-white/10 hover:bg-[#FF4D15] hover:border-[#FF4D15] text-stone-200 hover:text-white flex items-center justify-center transition-all duration-200"
                  >
                    <Icon className="text-base" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (Includes Blog) */}
          <nav
            aria-label="Quick Links"
            className="lg:col-span-2 flex flex-col gap-3"
          >
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF4D15] font-semibold mb-1">
              Company
            </h2>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-stone-300 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.name}</span>
                    {link.href === "/blog" && (
                      <span className="ml-1.5 px-1.5 py-0.5 rounded bg-[#FF4D15]/20 text-[#FF4D15] text-[9px] font-bold uppercase tracking-wider">
                        New
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Core Services */}
          <nav
            aria-label="Services Links"
            className="lg:col-span-3 flex flex-col gap-3"
          >
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF4D15] font-semibold mb-1">
              Services
            </h2>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-xs sm:text-sm text-stone-300 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact & Direct CTA Box */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF4D15] font-semibold">
              Get In Touch
            </h2>

            <address className="not-italic space-y-3 text-xs sm:text-sm text-stone-300">
              <a
                href="mailto:hello@yashdigital.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <FiMail className="text-[#FF4D15] shrink-0" />
                <span>hello@yashdigital.com</span>
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <FiPhone className="text-[#FF4D15] shrink-0" />
                <span>+91 98765 43210</span>
              </a>
              <p className="flex items-start gap-2.5">
                <FiMapPin className="text-[#FF4D15] shrink-0 mt-0.5" />
                <span>India · Serving Clients Worldwide</span>
              </p>
            </address>

            <Link
              href="/get-quote"
              className="mt-2 inline-flex items-center justify-between gap-3 px-5 py-3 rounded-2xl bg-[#261e20] hover:bg-[#FF4D15] border border-white/10 hover:border-[#FF4D15] text-xs sm:text-sm font-semibold text-white transition-all duration-200 group"
            >
              <span>Start a Project</span>
              <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {currentYear} Yash Digital Agency. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}