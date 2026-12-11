"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiVideo,
  FiPenTool,
  FiCode,
  FiSearch,
  FiTrendingUp,
  FiShare2,
  FiCheck,
  FiClock,
  FiLayers,
  FiShield,
  FiStar,
  FiPlus,
  FiMinus,
  FiPhone,
  FiZap,
  FiTarget,
  FiAward,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import type { ServiceDetail } from "@/data/servicesData";

type CategoryId = "all" | "creative" | "engineering" | "growth";

interface ServiceItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  tools: string[];
  metric: string;
  turnaround: string;
  bestFor: string;
  image: string;
  alt: string;
  icon: React.ElementType;
}

interface ServiceCategory {
  id: Exclude<CategoryId, "all">;
  code: string;
  name: string;
  subtitle: string;
  badgeColor: string;
  services: ServiceItem[];
}

const defaultServiceCategories: ServiceCategory[] = [
  {
    id: "creative",
    code: "CATEGORY 01",
    name: "Creative & Video Production",
    subtitle:
      "Attention-engineered video editing, motion graphics, and luxury visual identities designed to stop the scroll and boost CTR.",
    badgeColor: "bg-rose-50 text-[#EF2326] border-rose-200",
    services: [
      {
        id: "video-editing",
        number: "01",
        tag: "PRIMARY SPECIALTY · POST-PRODUCTION",
        title: "High-Retention Video Editing & Reels",
        tagline:
          "Scroll-stopping pacing built for 70%+ watch time and direct conversions.",
        description:
          "Attention is won or lost in the first 3 seconds. Our editors combine cinematic pacing, custom After Effects motion graphics, crisp SFX sound design, and visual pattern interrupts to turn raw footage into viral Instagram Reels, YouTube documentaries, and high-ROAS video ads.",
        deliverables: [
          "Instagram Reels, YouTube Shorts & 4K Vertical Edits",
          "Long-Form YouTube & Documentary Storytelling",
          "Custom Motion Graphics & Kinetic Typography",
          "Studio-Grade Sound Design & Color Grading",
          "Direct-Response Meta & YouTube Performance Ads",
          "Multiple 3-Second Hook Variations for A/B Testing",
        ],
        tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Sound FX"],
        metric: "72% Avg. Retention",
        turnaround: "24–48 Hours (Short-Form)",
        bestFor: "Creators, D2C Brands & Coaches",
        image: "/vedio.png",
        alt: "High-retention 4K video editing, Reels, and motion graphics by Yash Digital Agency",
        icon: FiVideo,
      },
      {
        id: "graphic-designing",
        number: "02",
        tag: "BRANDING & AD CREATIVES",
        title: "Luxury Graphic Designing & Visual Identity",
        tagline:
          "Executive visual systems that elevate brand trust and lower ad costs.",
        description:
          "Generic templates kill authority. We craft custom brand identities, high-CTR YouTube thumbnails, carousel decks, and conversion-tested static ad creatives that position your business in the premium tier and make every click cheaper.",
        deliverables: [
          "Complete Brand Identity, Logos & Typography Rules",
          "High-CTR YouTube Thumbnails & Social Carousels",
          "Static Meta & Google Performance Ad Creatives",
          "Clean UI/UX Design Systems & Web Wireframes",
          "Executive Pitch Decks & Company Profiles",
          "Packaging & Print-Ready Marketing Collateral",
        ],
        tools: ["Figma", "Photoshop", "Illustrator", "Brand Systems"],
        metric: "3.4x Higher Ad CTR",
        turnaround: "24–72 Hours",
        bestFor: "Startups, E-Commerce & B2B Brands",
        image: "/graphic.png",
        alt: "Luxury graphic designing, logos, and high-CTR ad creatives by Yash Digital Agency",
        icon: FiPenTool,
      },
    ],
  },
  {
    id: "engineering",
    code: "CATEGORY 02",
    name: "Engineering & Web Systems",
    subtitle:
      "Custom, zero-bloat Next.js websites, MERN stack applications, and admin dashboards built for 99/100 Core Web Vitals.",
    badgeColor: "bg-sky-50 text-sky-700 border-sky-200",
    services: [
      {
        id: "software-development",
        number: "03",
        tag: "FULL-STACK WEB & SAAS",
        title: "Custom Software & Next.js Web Development",
        tagline:
          "Lightning-fast, SEO-native platforms engineered for speed and lead conversion.",
        description:
          "Slow, template-heavy websites quietly leak revenue every day. We build custom Next.js, React, TypeScript, and MongoDB applications with Server-Side Rendering, mobile-first UI/UX, and rock-solid backend architecture that ranks faster and converts better.",
        deliverables: [
          "SEO-Native Next.js & React Business Websites",
          "Full-Stack MERN Applications & SaaS Platforms",
          "High-Converting E-Commerce Storefronts",
          "Custom Admin Panels, CRMs & Lead Dashboards",
          "REST APIs, Payment Gateways & Webhook Systems",
          "95+ Lighthouse Performance & Zero Layout Shift",
        ],
        tools: ["Next.js", "React", "TypeScript", "MongoDB", "Node.js", "Tailwind"],
        metric: "99/100 Speed Score",
        turnaround: "2–4 Weeks",
        bestFor: "Growing Businesses, SaaS & Enterprises",
        image: "/software.png",
        alt: "Custom Next.js, React, and MongoDB software development by Yash Digital Agency",
        icon: FiCode,
      },
    ],
  },
  {
    id: "growth",
    code: "CATEGORY 03",
    name: "Search, Paid Ads & Social Growth",
    subtitle:
      "Compounding organic search visibility, ROI-backed paid ad funnels, and end-to-end social media execution.",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    services: [
      {
        id: "digital-marketing",
        number: "04",
        tag: "SEARCH & AI VISIBILITY",
        title: "100% Technical SEO & AI Search (AEO)",
        tagline:
          "Dominate Google Page 1 and next-gen AI search answers with clean architecture.",
        description:
          "We engineer sustainable inbound pipelines. From deep technical SEO audits and JSON-LD structured data to programmatic multi-city landing pages and local map pack dominance, we make sure high-intent buyers find you before your competitors.",
        deliverables: [
          "100% On-Page & Technical SEO Audits & Execution",
          "Programmatic & Multi-City Local SEO Architecture",
          "Rich JSON-LD Schema, XML Sitemaps & Crawl Fixes",
          "AI Overview & Answer Engine Optimization (AEO)",
          "Google Business Profile (GMB) Local 3-Pack Boost",
          "Monthly Keyword Ranking & Conversion Reports",
        ],
        tools: ["Search Console", "GA4", "JSON-LD", "Programmatic SEO"],
        metric: "280% Organic Growth",
        turnaround: "Live in 7 Days",
        bestFor: "Local Businesses, Service Brands & B2B",
        image: "/seo.png",
        alt: "100% Technical SEO, Local SEO, and AI Search Optimization by Yash Digital Agency",
        icon: FiSearch,
      },
      {
        id: "paid-advertising",
        number: "05",
        tag: "PERFORMANCE MARKETING",
        title: "Google & Meta Performance Ads (PPC)",
        tagline:
          "Hyper-targeted acquisition funnels focused on lowest CPL and strict ROAS.",
        description:
          "Stop burning ad budgets on unqualified clicks. We pair scroll-stopping video and static creatives with tightly segmented Meta Advantage+ and Google high-intent Search campaigns—tracked end-to-end so every rupee is accountable.",
        deliverables: [
          "High-Intent Google Search & Display Campaigns",
          "Meta (Instagram & Facebook) Lead & Sales Funnels",
          "Pixel, Conversions API (CAPI) & Event Tracking",
          "Landing Page Conversion Rate Optimization (CRO)",
          "Weekly Creative Testing & Bid Scaling",
          "Live Transparent Cost-Per-Lead Dashboards",
        ],
        tools: ["Google Ads", "Meta Ads", "Conversions API", "CRO"],
        metric: "4.6x Avg. Paid ROAS",
        turnaround: "Launch in 5–7 Days",
        bestFor: "D2C Stores, Clinics, Real Estate & Agencies",
        image: "/add.png",
        alt: "Google Ads and Meta PPC performance marketing by Yash Digital Agency",
        icon: FiTrendingUp,
      },
      {
        id: "social-media-management",
        number: "06",
        tag: "ORGANIC DISTRIBUTION",
        title: "End-to-End Social Media Management",
        tagline:
          "Turn passive followers into booked discovery calls on autopilot.",
        description:
          "Founders don't have 15 hours a week to research trends, write hooks, and post consistently. We run your complete content engine—from niche positioning and viral hook scripting to daily multi-platform publishing and inbound DM funnels.",
        deliverables: [
          "Monthly Content Strategy & Viral Hook Scripting",
          "Full Instagram, YouTube & LinkedIn Management",
          "Consistent Multi-Platform Scheduling & Publishing",
          "Profile Optimization & Bio-to-Lead Funnel Setup",
          "Active Community Engagement & Trend Execution",
          "Monthly Reach, Retention & Inbound Lead Reports",
        ],
        tools: ["Instagram", "YouTube", "LinkedIn", "Content Systems"],
        metric: "+45K Organic Scale",
        turnaround: "Monthly Retainer",
        bestFor: "Founders, Personal Brands & Companies",
        image: "/social.png",
        alt: "End-to-end social media management and growth systems by Yash Digital Agency",
        icon: FiShare2,
      },
    ],
  },
];

const categoryTabs: { id: CategoryId; label: string; count: number }[] = [
  { id: "all", label: "All Categories", count: 6 },
  { id: "creative", label: "Creative & Video", count: 2 },
  { id: "engineering", label: "Engineering & Web", count: 1 },
  { id: "growth", label: "SEO, Ads & Social", count: 3 },
];

const quickJumpLinks = [
  { label: "01. Video Editing", id: "video-editing" },
  { label: "02. Graphic Design", id: "graphic-designing" },
  { label: "03. Next.js Software", id: "software-development" },
  { label: "04. Technical SEO", id: "digital-marketing" },
  { label: "05. Paid Ads", id: "paid-advertising" },
  { label: "06. Social Media", id: "social-media-management" },
];

const workflowSteps = [
  {
    step: "01",
    phase: "AUDIT",
    title: "Discovery & Bottleneck Audit",
    desc: "We review your current content retention, website speed, SEO gaps, and lead funnel to pinpoint the fastest ROI wins.",
  },
  {
    step: "02",
    phase: "BLUEPRINT",
    title: "Strategy, Scripts & Wireframes",
    desc: "We lock in your creative direction, viral hook bank, UI/UX layout, and keyword architecture before production begins.",
  },
  {
    step: "03",
    phase: "EXECUTION",
    title: "Parallel Creative & Code Sprint",
    desc: "Editors, designers, and Next.js developers execute together in weekly sprints—shipping crisp deliverables on schedule.",
  },
  {
    step: "04",
    phase: "SCALE",
    title: "Launch, Track & Compound",
    desc: "We measure watch time, search rankings, and lead quality weekly, doubling down on winning creatives and pages.",
  },
];

const engagementModels = [
  {
    name: "Fixed-Scope Project Sprint",
    badge: "ONE-TIME BUILD",
    description:
      "Ideal when you need a high-converting Next.js website, complete brand identity, or a 100% Technical SEO overhaul.",
    features: [
      "Clear milestones & fixed delivery timeline",
      "100% On-Page & Technical SEO baked in",
      "Full source code & brand asset ownership",
      "30 days post-launch priority support",
    ],
    cta: "Request Project Scope",
    highlighted: false,
  },
  {
    name: "Monthly Growth Retainer",
    badge: "MOST POPULAR",
    description:
      "Our flagship partnership uniting high-retention video editing, graphic creatives, social media management, and ongoing SEO/ads.",
    features: [
      "Dedicated creative + engineering squad",
      "Weekly Reels, creatives & SEO iterations",
      "Direct founder WhatsApp communication",
      "Transparent weekly ROI & lead reporting",
    ],
    cta: "Start Monthly Retainer",
    highlighted: true,
  },
  {
    name: "Custom Enterprise Scale",
    badge: "TAILORED SQUAD",
    description:
      "Built for funded startups and multi-city enterprises requiring custom SaaS platforms, programmatic SEO, and high-volume ad production.",
    features: [
      "Custom MERN & Next.js software architecture",
      "High-volume A/B tested video & static ads",
      "Priority turnaround & NDA protection",
      "Dedicated growth strategist & reporting",
    ],
    cta: "Book Strategy Call",
    highlighted: false,
  },
];

const testimonials = [
  {
    name: "Rohan Kapoor",
    role: "Founder, Aura D2C",
    service: "Video Editing & Reels",
    result: "4.2M+ Views",
    quote:
      "Inke video editors aur hook scripts ne hamare Instagram Reels ka retention double kar diya. Har deliverable crisp aur on-time hota hai.",
    initials: "RK",
  },
  {
    name: "Ananya Mehta",
    role: "Marketing Head, Velox Tech",
    service: "Next.js & Technical SEO",
    result: "280% SEO Growth",
    quote:
      "Next.js rebuild aur 100% Technical SEO ke baad hamari organic leads 3 mahine mein triple ho gayi. Zero bloat, pure performance.",
    initials: "AM",
  },
  {
    name: "Siddharth Tiwari",
    role: "Director, Apex Fintech",
    service: "Graphic Design & Ads",
    result: "3.4x Ad CTR",
    quote:
      "Graphic design aur Meta ad creatives itne premium hain ki hamara cost-per-lead 40% drop ho gaya. Best agency investment.",
    initials: "ST",
  },
];

const serviceFaqs = [
  {
    q: "Can I combine Video Editing, Website Development, and SEO in one package?",
    a: "Yes. Most clients choose a unified Monthly Growth Retainer combining high-retention video editing, graphic creatives, Next.js maintenance, and 100% Technical SEO under one dedicated team.",
  },
  {
    q: "How fast do you deliver video editing and graphic design assets?",
    a: "Short-form Reels, Shorts, and static ad creatives are delivered within 24 to 48 hours. Long-form YouTube documentaries and full brand identities take 3 to 5 business days.",
  },
  {
    q: "Are all websites built by Yash Digital mobile-friendly and 100% SEO-ready?",
    a: "Every website ships mobile-first on Next.js with 95+ Core Web Vitals, clean semantic HTML, dynamic metadata, JSON-LD schema, and automated XML sitemaps.",
  },
  {
    q: "How many revision rounds are included per deliverable?",
    a: "We include 2 to 3 structured revision rounds per deliverable so every video cut, graphic, and page section matches your exact brand standard.",
  },
  {
    q: "Do I retain 100% ownership of the code, designs, and ad accounts?",
    a: "Yes. You keep complete ownership of your GitHub repositories, domains, MongoDB databases, brand source files, and ad accounts with zero lock-in.",
  },
  {
    q: "How quickly can we get started?",
    a: "Onboarding takes less than 24 hours. Message us on WhatsApp or submit the contact form, and Yash Tripathi will connect for a free 15-minute audit call.",
  },
];

const categoryConfig = {
  creative: {
    code: "CATEGORY 01",
    name: "Creative & Video Production",
    subtitle:
      "Attention-engineered video editing, motion graphics, and luxury visual identities designed to stop the scroll and boost CTR.",
    badgeColor: "bg-rose-50 text-[#EF2326] border-rose-200",
  },
  engineering: {
    code: "CATEGORY 02",
    name: "Engineering & Web Systems",
    subtitle:
      "Custom software, websites, and scalable systems built around your business workflows.",
    badgeColor: "bg-sky-50 text-sky-700 border-sky-200",
  },
  growth: {
    code: "CATEGORY 03",
    name: "Growth, Search & Social",
    subtitle:
      "Performance marketing, search visibility, and social campaigns focused on measurable growth.",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
} satisfies Record<Exclude<CategoryId, "all">, Omit<ServiceCategory, "id" | "services">>;

function iconForService(slug: string): React.ElementType {
  if (slug.includes("video")) return FiVideo;
  if (slug.includes("design") || slug.includes("graphic")) return FiPenTool;
  if (slug.includes("software") || slug.includes("website")) return FiCode;
  if (slug.includes("seo") || slug.includes("search")) return FiSearch;
  if (slug.includes("social")) return FiShare2;
  return FiTrendingUp;
}

function categoriesFromServices(services: ServiceDetail[]): ServiceCategory[] {
  const grouped: Record<Exclude<CategoryId, "all">, ServiceItem[]> = {
    creative: [],
    engineering: [],
    growth: [],
  };

  for (const service of services) {
    const id: Exclude<CategoryId, "all"> =
      service.slug.includes("software") || service.slug.includes("website")
        ? "engineering"
        : service.slug.includes("video") ||
            service.slug.includes("graphic") ||
            service.slug.includes("design")
          ? "creative"
          : "growth";
    const Icon = iconForService(service.slug);
    grouped[id].push({
      id: service.slug,
      number: String(service.wheelNum).padStart(2, "0"),
      tag: service.badge,
      title: service.shortTitle,
      tagline: service.wheelDesc,
      description: service.heroDescription,
      deliverables: service.deliverables.map((item) => item.title),
      tools: service.tools,
      metric: `${service.topStatValue} ${service.topStatLabel}`,
      turnaround: service.turnaround,
      bestFor: service.deliverablesHeading,
      image: service.image,
      alt: service.alt,
      icon: Icon,
    });
  }

  return (Object.keys(categoryConfig) as Array<Exclude<CategoryId, "all">>)
    .filter((id) => grouped[id].length > 0)
    .map((id) => ({ id, ...categoryConfig[id], services: grouped[id] }));
}

export default function ServicesPageClient({
  serviceRecords,
}: {
  serviceRecords: ServiceDetail[];
}) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const serviceCategories = serviceRecords.length
    ? categoriesFromServices(serviceRecords)
    : defaultServiceCategories;
  const visibleCategories =
    activeCategory === "all"
      ? serviceCategories
      : serviceCategories.filter((cat) => cat.id === activeCategory);

  const handleQuickJump = (targetId: string) => {
    setActiveCategory("all");
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 40);
  };

  const buildWhatsappLink = (serviceName: string) =>
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      `Hi Yash Digital! I'm interested in your ${serviceName} service. Please share details.`
    );

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      {/* =========================================================
          1. CINEMATIC DARK PAGE BANNER
      ========================================================= */}
      <section
        aria-labelledby="services-hero-heading"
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
            id="services-hero-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-3xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.1] text-white"
          >
            Our Full-Stack{" "}
            <span className="text-[#EF2326]">Digital Services</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3.5 text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            From high-retention 4K video editing and luxury graphic design to
            99/100 Next.js software and 100% Technical SEO — explore every
            capability organized by category.
          </motion.p>

          {/* Centered Dark Pill Breadcrumb */}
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
            <span className="text-[#FCA5A5]">Services</span>
          </motion.nav>
        </div>
      </section>

      {/* =========================================================
          2. OVERLAPPING CATEGORY FILTER + QUICK-JUMP CONTROL BAR
      ========================================================= */}
      <section
        aria-label="Filter and Jump to Services"
        className="relative z-20 -mt-9 px-4 sm:px-6 lg:px-10 pb-6"
      >
        <div className="max-w-[1440px] mx-auto rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-[0_14px_38px_rgba(15,23,42,0.08)] space-y-3.5">
          {/* Row 1: Category Filter Tabs + Proof Badges */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Service Categories"
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              {categoryTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#EF2326] text-white shadow-[0_6px_18px_rgba(239,35,38,0.28)]"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-[#0F172A]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white text-slate-500"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <FiZap className="text-[#EF2326]" /> 24–48h Creative Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiTarget className="text-sky-600" /> 100% On-Page SEO
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiShield className="text-emerald-600" /> Full Code Ownership
              </span>
            </div>
          </div>

          {/* Row 2: 1-Click Direct Service Jump Strip */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 mr-1">
              Quick Jump:
            </span>
            {quickJumpLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleQuickJump(item.id)}
                className="px-3 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#FEF2F2] border border-slate-200/80 hover:border-[#FECACA] text-[11px] font-semibold text-slate-700 hover:text-[#EF2326] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. CATEGORY-WISE DETAILED SERVICES SHOWCASE (16:9 FULL IMAGE FIT)
      ========================================================= */}
      <section
        id="all-services"
        aria-label="Detailed Services by Category"
        className="py-6 sm:py-8 px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-[1440px] mx-auto space-y-12">
          {visibleCategories.map((category) => (
            <div key={category.id} className="space-y-6">
              {/* Category Banner Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-slate-200/90">
                <div>
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-extrabold uppercase tracking-[0.16em] ${category.badgeColor}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {category.code}
                  </span>
                  <h2 className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
                    {category.name}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 max-w-xl md:text-right leading-relaxed">
                  {category.subtitle}
                </p>
              </div>

              {/* Service Deep-Dive Cards */}
              <div className="space-y-6">
                {category.services.map((service, idx) => {
                  const Icon = service.icon;
                  const isReversed = idx % 2 === 1;

                  return (
                    <motion.article
                      key={service.id}
                      id={service.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.45 }}
                      className="scroll-mt-28 group rounded-3xl bg-white border border-slate-200/90 hover:border-[#EF2326]/45 p-5 sm:p-7 lg:p-8 shadow-[0_8px_28px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_45px_rgba(15,23,42,0.09)] transition-all duration-300"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                        {/* Content Column */}
                        <div
                          className={`lg:col-span-7 ${
                            isReversed ? "lg:order-2" : "lg:order-1"
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-3 mb-3.5">
                            <span className="w-10 h-10 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#EF2326] group-hover:bg-[#EF2326] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                              <Icon className="text-lg" />
                            </span>
                            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#EF2326]">
                              {service.number} / {service.tag}
                            </span>
                          </div>

                          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                            {service.title}
                          </h3>

                          <p className="mt-1.5 text-sm sm:text-base font-semibold text-slate-800">
                            {service.tagline}
                          </p>

                          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {service.description}
                          </p>

                          {/* 6 Deliverables Grid */}
                          <ul className="mt-5 rounded-2xl bg-[#F8FAFC] border border-slate-100 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-700"
                              >
                                <span className="w-4 h-4 rounded-full bg-[#EF2326] text-white flex items-center justify-center shrink-0 mt-0.5">
                                  <FiCheck className="text-[10px] stroke-[3]" />
                                </span>
                                <span className="leading-snug">{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Tools & Tech Stack Pills */}
                          <div className="mt-4 flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                              Stack:
                            </span>
                            {service.tools.map((tool) => (
                              <span
                                key={tool}
                                className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200/70 text-[11px] font-semibold text-slate-700"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>

                          {/* Action Buttons + Turnaround */}
                          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_8px_20px_rgba(239,35,38,0.28)] group/btn"
                            >
                              <span>Book {service.title.split(" ")[0]} Service</span>
                              <FiArrowRight className="text-sm group-hover/btn:translate-x-0.5 transition-transform" />
                            </Link>

                            <a
                              href={buildWhatsappLink(service.title)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-50 hover:bg-[#25D366] text-emerald-700 hover:text-white border border-emerald-200 hover:border-[#25D366] text-xs sm:text-sm font-semibold transition-all"
                            >
                              <FaWhatsapp className="text-base" />
                              <span>WhatsApp Inquiry</span>
                            </a>

                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 ml-auto">
                              <FiClock className="text-[#EF2326]" />
                              {service.turnaround}
                            </span>
                          </div>
                        </div>

                        {/* Visual Spotlight Column — Exact 16:9 Full Visibility */}
                        <div
                          className={`lg:col-span-5 ${
                            isReversed ? "lg:order-1" : "lg:order-2"
                          }`}
                        >
                          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1120] shadow-[0_14px_38px_rgba(15,23,42,0.12)]">
                            <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B1120]">
                              <Image
                                src={service.image}
                                alt={service.alt}
                                fill
                                quality={95}
                                sizes="(max-width: 1024px) 100vw, 42vw"
                                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/45 to-transparent"
                              />
                              <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EF2326] text-white text-[11px] font-bold shadow-md">
                                <FiAward className="text-xs" />
                                {service.metric}
                              </span>
                            </div>

                            <div className="p-4 sm:p-5 bg-[#0F172A] text-white flex items-center justify-between gap-4 border-t border-slate-800">
                              <div>
                                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                                  Ideal For
                                </p>
                                <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                                  {service.bestFor}
                                </p>
                              </div>
                              <span className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-[#EF2326] shrink-0">
                                <FiLayers className="text-base" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          4. 4-STEP DELIVERY WORKFLOW (CRISP WHITE BAND)
      ========================================================= */}
      <section
        aria-labelledby="workflow-heading"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-white border-y border-slate-200/80 mt-6"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                  Execution Process
                </span>
              </div>
              <h2
                id="workflow-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
              >
                From Audit to Scale in{" "}
                <span className="text-[#EF2326]">4 Structured Steps</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md lg:text-right leading-relaxed">
              Clear milestones, direct communication, and zero bottlenecks from
              day one to compounding results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 hover:border-[#EF2326]/40 p-5 sm:p-6 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black font-mono text-slate-300">
                    {item.step}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#EF2326] text-[10px] font-bold tracking-wider">
                    {item.phase}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. FLEXIBLE ENGAGEMENT MODELS
      ========================================================= */}
      <section
        aria-labelledby="engagement-heading"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC] border-b border-slate-200/80"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                How You Can Partner With Us
              </span>
            </div>
            <h2
              id="engagement-heading"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
            >
              Engagement Models Built{" "}
              <span className="text-[#EF2326]">Around Your Goals</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {engagementModels.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition-all ${
                  plan.highlighted
                    ? "bg-[#0F172A] text-white border-slate-800 shadow-[0_20px_50px_rgba(15,23,42,0.2)]"
                    : "bg-white text-[#0F172A] border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                      plan.highlighted
                        ? "bg-[#EF2326] text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {plan.badge}
                  </span>

                  <h3 className="mt-4 text-xl sm:text-2xl font-extrabold">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                      plan.highlighted ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul
                    className={`mt-5 pt-5 border-t space-y-2.5 ${
                      plan.highlighted ? "border-white/10" : "border-slate-100"
                    }`}
                  >
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
                          plan.highlighted ? "text-slate-200" : "text-slate-700"
                        }`}
                      >
                        <FiCheck className="text-[#EF2326] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    plan.highlighted
                      ? "bg-[#EF2326] hover:bg-[#DC2626] text-white shadow-[0_8px_22px_rgba(239,35,38,0.38)]"
                      : "bg-[#0F172A] hover:bg-[#EF2326] text-white"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <FiArrowUpRight className="text-base" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. VERIFIED CLIENT RESULTS STRIP
      ========================================================= */}
      <section
        aria-labelledby="services-reviews-heading"
        className="py-12 sm:py-14 px-4 sm:px-6 lg:px-10 bg-white border-b border-slate-200/80"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                  Verified Client Trust
                </span>
              </div>
              <h2
                id="services-reviews-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
              >
                Results That Speak{" "}
                <span className="text-[#EF2326]">For Themselves</span>
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#EF2326] hover:text-[#0F172A] transition-colors"
            >
              <span>Become Our Next Case Study</span>
              <FiArrowUpRight className="text-base" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar key={i} className="fill-current text-xs" />
                      ))}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[10px] font-bold text-[#EF2326]">
                      {t.result}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-full bg-[#0F172A] text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {t.initials}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {t.name}
                      </h3>
                      <p className="text-[11px] text-slate-500">{t.role}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                    {t.service}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          7. SERVICES FAQ + EXECUTIVE CLOSING CTA
      ========================================================= */}
      <section
        aria-labelledby="services-faq-heading"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]"
      >
        <div className="max-w-4xl mx-auto mb-12">
          <div className="text-center mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EF2326]">
              Common Questions
            </span>
            <h2
              id="services-faq-heading"
              className="mt-1.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
            >
              Services &amp; Onboarding FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {serviceFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? "border-[#EF2326]/50 bg-white shadow-[0_10px_28px_rgba(239,35,38,0.07)]"
                      : "border-slate-200/90 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                  >
                    <span
                      className={`text-sm sm:text-[15px] font-bold ${
                        isOpen ? "text-[#EF2326]" : "text-[#0F172A]"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#EF2326] text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="text-xs stroke-[2.5]" />
                      ) : (
                        <FiPlus className="text-xs stroke-[2.5]" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Executive Dark Conversion Banner */}
        <div className="max-w-[1440px] mx-auto relative rounded-[2rem] bg-[#0F172A] text-white p-7 sm:p-11 lg:p-12 overflow-hidden shadow-[0_20px_55px_rgba(15,23,42,0.2)] border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#EF2326]/25 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FCA5A5]">
              Ready to Scale?
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Let&apos;s Build Your Custom Growth Package Today.
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-300">
              Get a free 15-minute strategy audit covering your video retention,
              Next.js speed, and 100% Technical SEO roadmap.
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
              href={buildWhatsappLink("Full Growth Package")}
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
        </div>
      </section>
    </div>
  );
}