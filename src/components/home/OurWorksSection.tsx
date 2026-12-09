"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiTrendingUp,
  FiUsers,
  FiAward,
  FiStar,
  FiZap,
  FiVideo,
  FiPenTool,
  FiCode,
  FiSearch,
  FiShare2,
  FiBarChart2,
  FiLayers,
  FiCheckCircle,
} from "react-icons/fi";

type Category =
  | "All"
  | "Video Editing"
  | "Graphic Designing"
  | "Software"
  | "Social Media";

interface Project {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  client: string;
  metric: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  href: string;
}

const performanceStats = [
  {
    value: "150",
    suffix: "+",
    badge: "+140% YoY",
    badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    title: "Brands & Creators Scaled",
    subtitle: "Across India & Global Markets",
    icon: FiUsers,
  },
  {
    value: "10M",
    suffix: "+",
    badge: "72% Retention",
    badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    title: "Organic & Paid Views",
    subtitle: "High-Retention Reels & Video Ads",
    icon: FiZap,
  },
  {
    value: "99",
    suffix: "/100",
    badge: "Core Web Vitals",
    badgeStyle: "bg-red-50 text-[#EF2326] border-red-200/80",
    title: "Next.js Speed Benchmark",
    subtitle: "100% On-Page & Technical SEO",
    icon: FiAward,
  },
  {
    value: "4.9",
    suffix: "★",
    badge: "96% Retention",
    badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    title: "Client Satisfaction Rating",
    subtitle: "Transparent Weekly ROI Reporting",
    icon: FiStar,
  },
];

const leftEcosystemItems = [
  {
    title: "Video Editing & Reels",
    metric: "4K · 72% Retention",
    desc: "High-retention Reels, YouTube documentaries, and sound-designed hooks.",
    icon: FiVideo,
    cardStyle:
      "bg-emerald-50/90 border-emerald-200 hover:border-emerald-400",
    iconStyle: "text-emerald-600",
    dotColor: "bg-emerald-500",
    category: "Video Editing" as Category,
  },
  {
    title: "Graphic Design & Branding",
    metric: "3.4x Higher CTR",
    desc: "Luxury brand identities, high-CTR thumbnails, and scroll-stopping creatives.",
    icon: FiPenTool,
    cardStyle: "bg-pink-50/90 border-pink-200 hover:border-pink-400",
    iconStyle: "text-pink-600",
    dotColor: "bg-pink-500",
    category: "Graphic Designing" as Category,
  },
  {
    title: "Next.js & MERN Software",
    metric: "99/100 Speed",
    desc: "Blazing-fast websites, custom SaaS apps, and automated admin dashboards.",
    icon: FiCode,
    cardStyle: "bg-rose-50/90 border-rose-200 hover:border-rose-400",
    iconStyle: "text-[#EF2326]",
    dotColor: "bg-[#EF2326]",
    category: "Software" as Category,
  },
];

const rightEcosystemItems = [
  {
    title: "SEO & AI Search (AEO)",
    metric: "#1 Rank Focus",
    desc: "Rank #1 on Google and AI Overviews with 100% Technical & Local SEO.",
    icon: FiSearch,
    cardStyle: "bg-amber-50/90 border-amber-200 hover:border-amber-400",
    iconStyle: "text-amber-600",
    dotColor: "bg-amber-500",
    category: "Software" as Category,
  },
  {
    title: "Social Media Growth",
    metric: "+45K Organic",
    desc: "End-to-end content strategy, viral scripting, and inbound DM lead funnels.",
    icon: FiShare2,
    cardStyle: "bg-purple-50/90 border-purple-200 hover:border-purple-400",
    iconStyle: "text-purple-600",
    dotColor: "bg-purple-500",
    category: "Social Media" as Category,
  },
  {
    title: "Paid Ads & Analytics",
    metric: "4.6x Paid ROAS",
    desc: "High-ROAS Meta & Google ad campaigns backed by live conversion tracking.",
    icon: FiBarChart2,
    cardStyle: "bg-sky-50/90 border-sky-200 hover:border-sky-400",
    iconStyle: "text-sky-600",
    dotColor: "bg-sky-500",
    category: "All" as Category,
  },
];

const categories: Category[] = [
  "All",
  "Video Editing",
  "Graphic Designing",
  "Software",
  "Social Media",
];

const projects: Project[] = [
  {
    id: "viral-reels-documentary",
    title: "High-Retention Reels & YouTube Documentary Engine",
    category: "Video Editing",
    client: "D2C Tech & Creator Brand",
    metric: "4.2M+ Organic Views",
    description:
      "Cinematic pacing, custom motion graphics, and sound-designed hooks that boosted average viewer retention from 34% to 72% across 30+ short-form reels and long-form YouTube episodes.",
    tags: ["Motion Graphics", "Sound Design", "Color Grading"],
    image: "/card.png",
    alt: "High-retention video editing and motion graphics case study by Yash Digital",
    href: "/contact",
  },
  {
    id: "luxury-brand-identity",
    title: "Complete Brand Identity & High-CTR Ad Creatives",
    category: "Graphic Designing",
    client: "Premium Lifestyle & E-Commerce",
    metric: "3.4x Higher Ad CTR",
    description:
      "Redesigned the entire visual identity, packaging system, YouTube thumbnails, and Meta performance ad creatives to position the brand in the luxury tier and lower CPA by 41%.",
    tags: ["Brand Identity", "Ad Creatives", "UI/UX Systems"],
    image: "/banner.png",
    alt: "Luxury graphic designing and branding portfolio work by Yash Digital",
    href: "/contact",
  },
  {
    id: "nextjs-saas-ecommerce",
    title: "SEO-Engineered Next.js & MongoDB Platform",
    category: "Software",
    client: "Multi-City Service Enterprise",
    metric: "99/100 Core Web Vitals",
    description:
      "Architected a custom full-stack Next.js and MongoDB web application with programmatic location pages, dynamic XML sitemaps, and JSON-LD schema—driving 280% more organic leads in 90 days.",
    tags: ["Next.js", "MongoDB", "Technical SEO"],
    image: "/card.png",
    alt: "Custom Next.js and MongoDB software development project by Yash Digital",
    href: "/contact",
  },
  {
    id: "instagram-linkedin-scale",
    title: "90-Day Organic Social Media Growth System",
    category: "Social Media",
    client: "B2B Agency & Founder Brand",
    metric: "+45K Targeted Followers",
    description:
      "End-to-end content calendar, viral hook scripting, carousel production, and daily community management that turned passive scrollers into 120+ inbound discovery calls.",
    tags: ["Content Strategy", "Instagram Growth", "Lead Funnel"],
    image: "/banner.png",
    alt: "Organic social media management and growth campaign by Yash Digital",
    href: "/contact",
  },
  {
    id: "performance-video-ads",
    title: "Direct-Response UGC & Performance Video Ads",
    category: "Video Editing",
    client: "Fintech & SaaS Startup",
    metric: "4.6x Paid ROAS",
    description:
      "Scripted, edited, and A/B tested 18 hook variations for Meta and YouTube ads with crisp kinetic typography and conversion-focused CTAs that scaled monthly ad spend profitably.",
    tags: ["Performance Ads", "Hook Testing", "Kinetic Type"],
    image: "/card.png",
    alt: "Direct-response performance video ads editing by Yash Digital",
    href: "/contact",
  },
  {
    id: "custom-crm-dashboard",
    title: "Real-Time Client Portal & Analytics Dashboard",
    category: "Software",
    client: "Operations & Logistics Brand",
    metric: "60% Faster Workflows",
    description:
      "Built a role-based MERN stack dashboard with automated lead tracking, invoice generation, and live reporting—eliminating manual spreadsheets for a 40-person team.",
    tags: ["MERN Stack", "Custom Dashboard", "API Integration"],
    image: "/banner.png",
    alt: "Custom MERN stack software dashboard developed by Yash Digital",
    href: "/contact",
  },
];

export default function OurWorksSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleEcosystemClick = (category: Category) => {
    setActiveCategory(category);
    const portfolioEl = document.getElementById("portfolio-grid");
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="our-works"
      aria-labelledby="our-works-heading"
      className="relative w-full bg-[#F8FAFC] text-[#0F172A] overflow-hidden border-t border-slate-200/80"
    >
      {/* =========================================================
          BAND 1: PROVEN TRACK RECORD (TIGHT, COMPACT & DENSE)
      ========================================================= */}
      <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
                <FiTrendingUp className="text-[#EF2326] text-xs" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                  Proven Track Record &amp; Performance
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#0F172A]">
                Measurable Numbers That Drive{" "}
                <span className="text-[#EF2326]">Real Business Domination</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md lg:text-right leading-relaxed">
              Verified agency metrics across video retention, Next.js speed, and
              compounding organic growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {performanceStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl border border-slate-200/90 hover:border-[#EF2326]/45 bg-[#FAFAFA] hover:bg-white p-5 shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)] transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs text-[#EF2326] group-hover:bg-[#EF2326] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <Icon className="text-base" />
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${stat.badgeStyle}`}
                    >
                      {stat.badge}
                    </span>
                  </div>

                  <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-none">
                    {stat.value}
                    <span className="text-[#EF2326]">{stat.suffix}</span>
                  </p>
                  <h3 className="mt-2.5 text-sm font-bold text-[#0F172A]">
                    {stat.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {stat.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =========================================================
          BAND 2: FULL-STACK GROWTH ECOSYSTEM (ZERO EMPTY SPACE)
      ========================================================= */}
      <div
        aria-labelledby="ecosystem-heading"
        className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-10 border-y border-slate-200/80 bg-[#F4F7FB] overflow-hidden"
      >
        {/* Subtle Architectural Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-50"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#FECACA] shadow-xs mb-3">
              <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                Full-Stack Growth Ecosystem
              </span>
            </div>

            <h2
              id="ecosystem-heading"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
            >
              Digital Solutions{" "}
              <span className="text-[#EF2326]">That Deliver Results</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Our unified creative, software, and SEO ecosystem turns attention
              into traffic, qualified leads, and loyal customers. Click any
              pillar to filter case studies below.
            </p>
          </div>

          {/* Framed Full-Width Hub Container (Eliminates Floating Whitespace) */}
          <div className="relative rounded-3xl bg-white/90 backdrop-blur-sm border border-slate-200/90 p-5 sm:p-7 lg:p-8 shadow-[0_10px_35px_rgba(15,23,42,0.04)]">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Curved Dashed Connectors (Desktop Only) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1200 340"
                fill="none"
                className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
              >
                <path
                  d="M 420 58 C 500 58, 510 170, 560 170"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 420 170 L 560 170"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 420 282 C 500 282, 510 170, 560 170"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 780 58 C 700 58, 690 170, 640 170"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 780 170 L 640 170"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 780 282 C 700 282, 690 170, 640 170"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
              </svg>

              {/* LEFT 3 PASTEL PILL CARDS */}
              <div className="lg:col-span-4 space-y-3.5 relative z-10">
                {leftEcosystemItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleEcosystemClick(item.category)}
                      className={`w-full text-left relative rounded-2xl border px-4 py-3.5 flex items-center gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${item.cardStyle}`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0 ${item.iconStyle}`}
                      >
                        <Icon className="text-lg" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#0F172A] truncate">
                            {item.title}
                          </h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-slate-700 shrink-0">
                            {item.metric}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full ring-4 ring-white ${item.dotColor}`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* CENTER DARK CIRCULAR HUB + LIVE SUMMARY BADGE */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center py-4 lg:py-0 relative z-10">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 260"
                    className="absolute inset-0 w-full h-full"
                  >
                    <circle
                      cx="130"
                      cy="130"
                      r="122"
                      fill="none"
                      stroke="#FCA5A5"
                      strokeWidth="1.6"
                      strokeDasharray="6 8"
                    >
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 130 130"
                        to="360 130 130"
                        dur="22s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle
                      cx="130"
                      cy="130"
                      r="105"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="1.4"
                      strokeDasharray="4 7"
                    >
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="360 130 130"
                        to="0 130 130"
                        dur="16s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </svg>

                  <div className="relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-[#0F172A] shadow-[0_18px_40px_rgba(15,23,42,0.26)] border-4 border-white flex flex-col items-center justify-center text-center p-4">
                    <span className="w-11 h-11 rounded-full bg-[#EF2326] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(239,35,38,0.45)] mb-2.5">
                      <FiLayers className="text-lg" />
                    </span>
                    <p className="text-sm font-bold text-white leading-tight">
                      Digital Solutions
                    </p>
                    <p className="text-[11px] font-semibold text-[#EF2326] mt-0.5">
                      That Deliver Results
                    </p>
                  </div>
                </div>

                <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">
                  <FiCheckCircle className="text-[#EF2326]" />
                  <span>6 Unified Verticals · 1 Dedicated Team</span>
                </div>
              </div>

              {/* RIGHT 3 PASTEL PILL CARDS */}
              <div className="lg:col-span-4 space-y-3.5 relative z-10">
                {rightEcosystemItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleEcosystemClick(item.category)}
                      className={`w-full text-left relative rounded-2xl border px-4 py-3.5 flex items-center gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${item.cardStyle}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full ring-4 ring-white ${item.dotColor}`}
                      />
                      <span
                        className={`w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0 ${item.iconStyle}`}
                      >
                        <Icon className="text-lg" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#0F172A] truncate">
                            {item.title}
                          </h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-slate-700 shrink-0">
                            {item.metric}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          BAND 3: INTERACTIVE PORTFOLIO & CASE STUDIES (TIGHT GRID)
      ========================================================= */}
      <div
        id="portfolio-grid"
        className="scroll-mt-24 py-10 sm:py-14 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]"
      >
        <div className="max-w-[1440px] mx-auto">
          {/* Compact Header + Filter Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                  Selected Works &amp; Case Studies
                </span>
              </div>

              <h2
                id="our-works-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
              >
                Work That Drives{" "}
                <span className="text-[#EF2326]">Real Revenue.</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs"
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#EF2326] text-white shadow-[0_6px_16px_rgba(239,35,38,0.28)]"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tight 3-Column Portfolio Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group rounded-2xl border border-slate-200/90 hover:border-[#EF2326]/45 bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[0_6px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] hover:-translate-y-1"
                >
                  <div>
                    <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent"
                      />

                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        {project.category}
                      </span>

                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EF2326] text-white text-[10px] font-bold tracking-wide shadow-md">
                        <FiTrendingUp className="text-xs" />
                        {project.metric}
                      </span>
                    </div>

                    <div className="p-5">
                      <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400 font-semibold">
                        {project.client}
                      </p>

                      <h3 className="mt-1.5 text-base sm:text-lg font-bold tracking-tight text-[#0F172A] group-hover:text-[#EF2326] transition-colors leading-snug">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200/70 text-[11px] font-medium text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/70">
                    <Link
                      href={project.href}
                      aria-label={`Start a similar ${project.category} project`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#EF2326] transition-colors"
                    >
                      <span>Start Similar Project</span>
                      <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                    <span className="text-[11px] font-mono text-slate-400">
                      Case Study
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}