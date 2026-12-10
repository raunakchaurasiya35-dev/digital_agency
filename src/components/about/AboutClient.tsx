"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiCheck,
  FiTarget,
  FiEye,
  FiZap,
  FiShield,
  FiLayers,
  FiTrendingUp,
  FiAward,
  FiUsers,
  FiPhone,
  FiMapPin,
  FiVideo,
  FiCode,
  FiPenTool,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const authorityMetrics = [
  {
    value: "150+",
    label: "Brands & Creators Scaled",
    tag: "Pan-India & Global",
    icon: FiUsers,
  },
  {
    value: "10M+",
    label: "Organic & Paid Views",
    tag: "72% Avg. Retention",
    icon: FiVideo,
  },
  {
    value: "99/100",
    label: "Core Web Vitals Score",
    tag: "100% Technical SEO",
    icon: FiCode,
  },
  {
    value: "96%",
    label: "Client Retention Rate",
    tag: "4.9★ Rated Team",
    icon: FiAward,
  },
];

const coreValues = [
  {
    number: "01",
    title: "Retention-First Storytelling",
    description:
      "Every video cut, sound cue, thumbnail, and UI interaction is crafted to hold attention in the first 3 seconds and convert scrollers into leads.",
    icon: FiZap,
  },
  {
    number: "02",
    title: "100% SEO-Native Engineering",
    description:
      "We never bolt SEO on later. Semantic HTML, Server-Side Rendering, JSON-LD schema, and 99/100 speed are built into every line of code.",
    icon: FiTarget,
  },
  {
    number: "03",
    title: "One Unified Growth Squad",
    description:
      "Your video editors, graphic designers, Next.js engineers, and SEO strategists work together inside one aligned weekly sprint—zero agency silos.",
    icon: FiLayers,
  },
  {
    number: "04",
    title: "100% Ownership & Clarity",
    description:
      "You retain complete ownership of your codebase, brand assets, raw files, and ad accounts—backed by honest weekly ROI reporting.",
    icon: FiShield,
  },
];

// Tip: When you add real team portraits in /public/team/, simply swap the `image` paths below
const teamMembers = [
  {
    name: "Yash Tripathi",
    initials: "YT",
    role: "FOUNDER & CREATIVE DIRECTOR",
    specialty: "Growth Strategy & 4K Video Direction",
    image: "/vedio.png",
  },
  {
    name: "Vansh Tripathi",
    initials: "VT",
    role: "CO-FOUNDER & TECH LEAD",
    specialty: "Next.js, MERN & 100% Technical SEO",
    image: "/software.png",
  },
  {
    name: "Creative Design Lead",
    initials: "CD",
    role: "BRAND & VISUAL IDENTITY",
    specialty: "Luxury Branding, Thumbnails & UI/UX",
    image: "/graphic.png",
  },
  {
    name: "Performance Ads Lead",
    initials: "PA",
    role: "PAID MEDIA & FUNNELS",
    specialty: "Google Ads, Meta PPC & Live ROAS",
    image: "/add.png",
  },
];

const processSteps = [
  {
    step: "01",
    phase: "WEEK 1",
    title: "Deep Audit & Blueprint",
    description:
      "We audit your website speed, SEO bottlenecks, competitor positioning, and content retention to build a clear revenue-first roadmap.",
  },
  {
    step: "02",
    phase: "WEEK 2",
    title: "Design & Creative Systems",
    description:
      "We lock in your visual identity, UI/UX wireframes, viral hook scripts, and brand guidelines so every asset feels executive-grade.",
  },
  {
    step: "03",
    phase: "WEEK 2–4",
    title: "Full-Stack Execution",
    description:
      "Our editors, designers, and Next.js developers ship in parallel—high-retention Reels, custom web apps, and conversion ad creatives.",
  },
  {
    step: "04",
    phase: "ONGOING",
    title: "Launch & Compound ROI",
    description:
      "We monitor rankings, watch-time graphs, and cost-per-lead weekly—iterating continuously so your organic and paid growth compounds.",
  },
];

const stackItems = [
  "Premiere Pro & After Effects",
  "DaVinci Resolve",
  "Next.js & React",
  "TypeScript & Tailwind CSS",
  "MongoDB & Node.js",
  "100% Technical & Local SEO",
  "Figma UI/UX Systems",
  "Meta & Google Performance Ads",
];

export default function AboutClient() {
  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      "Hi Yash Digital! I visited your About page and would like to discuss a project."
    );

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      {/* =========================================================
          1. CINEMATIC DARK PAGE BANNER
      ========================================================= */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#0B0607] text-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_80%_at_50%_40%,rgba(239,35,38,0.28)_0%,rgba(127,29,29,0.22)_42%,#0B0607_82%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
        >
          <path
            fill="none"
            stroke="#EF2326"
            strokeWidth="2.5"
            strokeOpacity="0.65"
            d="M-40,260 C220,40 460,300 760,140 C1040,-10 1240,260 1480,70"
          />
          <path
            fill="none"
            stroke="#F97316"
            strokeWidth="1.6"
            strokeOpacity="0.5"
            d="M-40,180 C280,320 520,20 820,190 C1100,340 1280,80 1480,210"
          />
          <path
            fill="none"
            stroke="#DC2626"
            strokeWidth="3.5"
            strokeOpacity="0.35"
            d="M-40,90 C260,250 560,270 860,90 C1120,-40 1300,220 1480,140"
          />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h1
            id="about-hero-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-3xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.1] text-white"
          >
            About Yash Digital{" "}
            <span className="text-[#EF2326]">Agency</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3.5 text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            A full-stack creative, 4K video production, Next.js software, and
            100% Technical SEO powerhouse engineered for measurable brand
            growth.
          </motion.p>

          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-6 inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold"
          >
            <Link
              href="/"
              className="text-white/90 hover:text-white transition-colors"
            >
              Home
            </Link>
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF2326]" />
            <span className="text-[#FCA5A5]">About Us</span>
          </motion.nav>
        </div>
      </section>

      {/* =========================================================
          2. OVERLAPPING AUTHORITY METRICS BAR
      ========================================================= */}
      <section
        aria-label="Agency Impact Metrics"
        className="relative z-20 -mt-9 px-4 sm:px-6 lg:px-10 pb-10"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {authorityMetrics.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/40 p-4 sm:p-5 shadow-[0_12px_32px_rgba(15,23,42,0.08)] flex flex-col justify-between transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="w-9 h-9 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#EF2326] flex items-center justify-center shrink-0">
                    <Icon className="text-base" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {stat.tag}
                  </span>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          3. WHO WE ARE: AGENCY STORY & FOUNDER'S NOTE
      ========================================================= */}
      <section
        aria-labelledby="our-story-heading"
        className="py-10 sm:py-14 px-4 sm:px-6 lg:px-10 bg-white border-y border-slate-200/80"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: 16:9 Crisp Visual Showcase + Founder Quote */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-[0_14px_40px_rgba(15,23,42,0.1)] bg-[#0B1120]">
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B1120]">
                <Image
                  src="/vedio.png"
                  alt="Yash Digital Agency creative video production and Next.js engineering studio"
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/60 to-transparent"
                />
              </div>

              <div className="px-5 py-4 bg-[#0F172A] text-white border-t border-slate-800 flex items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FCA5A5]">
                    <FiMapPin className="text-[#EF2326]" /> Hari Om Apartment,
                    Ranipur · Global Delivery
                  </span>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-white">
                    Where Creative Precision Meets Code.
                  </p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-[#EF2326]/15 border border-[#EF2326]/30 text-[#EF2326] flex items-center justify-center shrink-0">
                  <FiVideo className="text-base" />
                </span>
              </div>
            </div>

            {/* Compact Founder Quote Strip */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-full bg-[#EF2326] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
                YT
              </span>
              <div>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic">
                  &ldquo;We started Yash Digital with one rule: never ship
                  generic templates or fluff. Every video edit, graphic, and
                  line of Next.js code must directly drive client revenue.&rdquo;
                </p>
                <p className="mt-2 text-xs font-bold text-[#0F172A]">
                  Yash Tripathi{" "}
                  <span className="font-medium text-slate-500">
                    — Founder, Yash Digital
                  </span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Agency Story & Problem-Solution Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                Who We Are
              </span>
            </div>

            <h2
              id="our-story-heading"
              className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
            >
              Built to Fix the{" "}
              <span className="text-[#EF2326]">Broken Agency Model.</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Most growing businesses hire one freelancer for video editing, a
              second vendor for a slow template website, and a third agency for
              SEO—and nothing connects together. Budgets leak, branding breaks,
              and leads stall.
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              <strong className="text-[#0F172A] font-semibold">
                Yash Digital
              </strong>{" "}
              replaces that chaos with a single synchronized ecosystem. Our{" "}
              <strong className="text-[#0F172A] font-semibold">
                video editors and graphic designers
              </strong>{" "}
              capture attention across Reels, YouTube, and Meta ads; our{" "}
              <strong className="text-[#0F172A] font-semibold">
                Next.js &amp; MERN engineers
              </strong>{" "}
              build lightning-fast platforms that convert; and our{" "}
              <strong className="text-[#0F172A] font-semibold">
                100% Technical SEO
              </strong>{" "}
              architecture compounds organic leads every single month.
            </p>

            {/* 4 Key Proof Checkpoints */}
            <ul className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "High-Retention 4K Video Editing & Reels",
                "Zero Generic Templates — 100% Custom UI/UX",
                "99/100 Core Web Vitals & Technical SEO",
                "Direct Founder Access & Weekly ROI Reports",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <span className="w-5 h-5 rounded-full bg-[#EF2326] text-white flex items-center justify-center shrink-0">
                    <FiCheck className="text-[11px] stroke-[3]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_8px_22px_rgba(239,35,38,0.28)] group"
              >
                <span>Start a Project With Us</span>
                <FiArrowRight className="text-base group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-all"
              >
                <span>Explore All Services</span>
                <FiArrowUpRight className="text-base" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          4. OUR MISSION, OUR VISION & CORE VALUES
      ========================================================= */}
      <section
        aria-labelledby="mission-vision-heading"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC] border-b border-slate-200/80"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-9">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                Purpose &amp; Direction
              </span>
            </div>

            <h2
              id="mission-vision-heading"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
            >
              Our Mission, Vision &amp;{" "}
              <span className="text-[#EF2326]">Core Standards</span>
            </h2>
          </div>

          {/* Side-by-Side Executive Mission & Vision Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
            {/* OUR MISSION */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#EF2326]/45 p-6 sm:p-8 shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-all"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="w-12 h-12 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-[#EF2326] flex items-center justify-center">
                  <FiTarget className="text-xl" />
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FEF2F2] text-[#EF2326] text-[10px] font-bold uppercase tracking-[0.16em]">
                  Our Mission
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                Turn Attention Into Predictable, Compounding Revenue
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our mission is to empower ambitious founders, creators, and
                enterprises with agency-grade video editing, unmistakable brand
                design, blazing-fast Next.js software, and 100% Technical SEO—so
                every rupee invested translates into measurable traffic,
                authority, and qualified client bookings.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                {[
                  "Retention-Engineered Content",
                  "99/100 Speed",
                  "ROI Accountability",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>

            {/* OUR VISION */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative rounded-3xl bg-[#0F172A] text-white border border-slate-800 p-6 sm:p-8 shadow-[0_14px_40px_rgba(15,23,42,0.18)] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#EF2326]/20 blur-3xl"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="w-12 h-12 rounded-2xl bg-[#EF2326] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(239,35,38,0.4)]">
                    <FiEye className="text-xl" />
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FCA5A5] text-[10px] font-bold uppercase tracking-[0.16em]">
                    Our Vision
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Become India&apos;s Most Trusted Full-Stack Digital Growth
                  Partner
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  We envision a digital landscape where growing businesses never
                  settle for bloated websites or forgettable social feeds. By
                  uniting world-class creative storytelling with modern
                  full-stack engineering and AI-ready search optimization, we
                  aim to set the benchmark for transparent, high-craft digital
                  execution globally.
                </p>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {[
                    "AI & Search Dominance",
                    "Global Craftsmanship",
                    "Long-Term Partnerships",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          </div>

          {/* 4 Core Values Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreValues.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/45 p-5 shadow-[0_4px_18px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 group-hover:bg-[#EF2326] group-hover:border-[#EF2326] text-[#EF2326] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <Icon className="text-lg" />
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-300 group-hover:text-[#EF2326] transition-colors">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. OUR GROWTH TEAM (16:9 FULL IMAGE VISIBILITY + AVATAR BADGE)
      ========================================================= */}
      <section
        aria-labelledby="growth-team-heading"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-white border-b border-slate-200/80"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                The Growth Squad
              </span>
            </div>

            <h2
              id="growth-team-heading"
              className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
            >
              Our <span className="text-[#EF2326]">Growth Team</span>
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              The dedicated video editors, graphic designers, Next.js engineers,
              and SEO strategists executing your digital dominance every single
              day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teamMembers.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/45 overflow-hidden shadow-[0_6px_22px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_38px_rgba(15,23,42,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B1120] border-b border-slate-100">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role} at Yash Digital Agency`}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/45 to-transparent"
                  />
                </div>

                <div className="relative p-5 bg-white">
                  {/* Overlapping Monogram Badge */}
                  <span className="-mt-10 mb-3 w-11 h-11 rounded-xl bg-[#0F172A] group-hover:bg-[#EF2326] text-white text-xs font-extrabold border-2 border-white shadow-md flex items-center justify-center transition-colors duration-300">
                    {member.initials}
                  </span>

                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#EF2326]">
                    {member.role}
                  </p>
                  <h3 className="mt-1 text-base sm:text-lg font-extrabold text-[#0F172A]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {member.specialty}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. 4-STEP GROWTH FRAMEWORK + TECH & CREATIVE STACK
      ========================================================= */}
      <section
        aria-labelledby="process-heading"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC] border-b border-slate-200/80"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                  How We Operate
                </span>
              </div>
              <h2
                id="process-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
              >
                A Proven 4-Step{" "}
                <span className="text-[#EF2326]">Growth Framework</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md lg:text-right leading-relaxed">
              Structured weekly sprints, clear milestones, and zero guesswork
              from initial audit to compounding organic &amp; paid revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/40 p-5 sm:p-6 shadow-[0_4px_16px_rgba(15,23,42,0.03)] transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black font-mono text-slate-200">
                    {item.step}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#EF2326] text-[10px] font-bold tracking-wider">
                    {item.phase}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Modern Tech & Creative Stack Strip */}
          <div className="mt-8 rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-8 h-8 rounded-lg bg-[#FEF2F2] text-[#EF2326] flex items-center justify-center">
                <FiPenTool className="text-sm" />
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0F172A]">
                Our Modern Stack
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {stackItems.map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. HIGH-CONTRAST EXECUTIVE CLOSING CTA
      ========================================================= */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[2rem] bg-[#0F172A] text-white p-7 sm:p-11 lg:p-12 overflow-hidden shadow-[0_20px_55px_rgba(15,23,42,0.2)] border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#EF2326]/25 blur-3xl"
            />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FCA5A5]">
                <FiTrendingUp className="text-[#EF2326]" /> Let&apos;s Scale
                Together
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Ready to Partner With a Team That Treats Your Growth Like Their
                Own?
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-300">
                Book a free 15-minute growth audit covering your video retention,
                website speed, and Technical SEO roadmap.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_8px_24px_rgba(239,35,38,0.38)] group"
              >
                <span>Start Your Project</span>
                <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-[#25D366] border border-white/15 hover:border-[#25D366] text-white text-xs sm:text-sm font-semibold transition-all"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp Direct</span>
              </a>

              <a
                href="tel:+918874984672"
                className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors"
              >
                <FiPhone className="text-[#EF2326]" />
                <span>+91 88749 84672</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}