"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiVideo,
  FiPenTool,
  FiCode,
  FiTrendingUp,
  FiShare2,
  FiCheck,
  FiStar,
  FiPlus,
  FiMinus,
  FiClock,
  FiLayers,
  FiShield,
} from "react-icons/fi";

const heroMetrics = [
  { value: "100+", label: "Projects Delivered" },
  { value: "10M+", label: "Organic & Paid Views" },
  { value: "99/100", label: "Core Web Vitals" },
  { value: "3.8x", label: "Average Client ROAS" },
];

const detailedServices = [
  {
    id: "video-editing",
    number: "01",
    tag: "POST-PRODUCTION & MOTION",
    title: "High-Retention Video Editing & Reels",
    tagline: "Scroll-stopping edits engineered for maximum watch time and conversions.",
    description:
      "Attention is the most expensive currency online. Our editors combine cinematic pacing, custom motion graphics, sound design, and 3-second visual hooks to turn raw footage into viral Instagram Reels, YouTube documentaries, and high-ROAS performance video ads.",
    deliverables: [
      "Instagram Reels, YouTube Shorts & TikTok Edits",
      "Long-Form YouTube & Documentary Editing",
      "Custom Motion Graphics & Kinetic Typography",
      "Professional Sound Design & Color Grading",
      "Direct-Response Meta & YouTube Video Ads",
      "Multiple Hook Variations for A/B Testing",
    ],
    metric: "72% Avg. Retention",
    turnaround: "24–48 Hours (Short-Form)",
    bestFor: "Creators, D2C Brands & Coaches",
    image: "/card.png",
    icon: FiVideo,
  },
  {
    id: "graphic-designing",
    number: "02",
    tag: "BRANDING & VISUAL IDENTITY",
    title: "Luxury Graphic Designing & Ad Creatives",
    tagline: "Premium visual systems that make your brand look undeniably expensive.",
    description:
      "Generic Canva templates kill brand trust. We craft custom visual identities, high-CTR YouTube thumbnails, carousel systems, and conversion-focused ad creatives that stop the scroll, elevate your perceived value, and lower your ad cost-per-click.",
    deliverables: [
      "Complete Brand Identity, Logos & Guidelines",
      "High-CTR YouTube Thumbnails & Social Carousels",
      "Meta & Google Static Performance Ad Creatives",
      "UI/UX Design Systems & Website Wireframes",
      "Investor Pitch Decks & Company Profiles",
      "Packaging & Print-Ready Marketing Collateral",
    ],
    metric: "3.4x Higher Ad CTR",
    turnaround: "24–72 Hours",
    bestFor: "Startups, E-Commerce & Agencies",
    image: "/banner.png",
    icon: FiPenTool,
  },
  {
    id: "software-development",
    number: "03",
    tag: "FULL-STACK ENGINEERING",
    title: "Custom Software & Next.js Web Development",
    tagline: "Blazing-fast websites and web apps built for 99/100 Core Web Vitals.",
    description:
      "Slow, bloated websites leak revenue every single day. We engineer custom Next.js, React, TypeScript, and MongoDB applications with Server-Side Rendering, clean mobile-first UI/UX, and rock-solid backend architecture designed to rank #1 and convert traffic.",
    deliverables: [
      "SEO-Native Next.js & React Business Websites",
      "Full-Stack MERN & Custom SaaS Applications",
      "E-Commerce Storefronts & Checkout Flows",
      "Custom Admin Panels, CRMs & Analytics Dashboards",
      "REST APIs, Payment Gateways & Webhook Integrations",
      "Zero Layout Shift & 95+ Lighthouse Performance",
    ],
    metric: "99/100 Speed Score",
    turnaround: "2–4 Weeks",
    bestFor: "Growing Businesses, SaaS & Enterprises",
    image: "/card.png",
    icon: FiCode,
  },
  {
    id: "digital-marketing",
    number: "04",
    tag: "SEARCH & PERFORMANCE GROWTH",
    title: "Digital Marketing & 100% Technical SEO",
    tagline: "Predictable inbound leads through search dominance and ROI ad funnels.",
    description:
      "We don't chase vanity impressions. We build programmatic SEO architectures, rich JSON-LD structured data, local SEO dominance, and tightly targeted Google & Meta ad campaigns that put your brand in front of ready-to-buy customers daily.",
    deliverables: [
      "100% On-Page & Technical SEO Audits & Fixes",
      "Programmatic & Multi-City Local SEO Pages",
      "JSON-LD Schema, XML Sitemaps & Crawl Optimization",
      "Meta (Instagram/Facebook) & Google Search Ads",
      "Landing Page Conversion Rate Optimization (CRO)",
      "Transparent Weekly ROI & Lead Tracking Reports",
    ],
    metric: "280% Organic Growth",
    turnaround: "Live in 7 Days",
    bestFor: "Service Businesses, Local Brands & B2B",
    image: "/banner.png",
    icon: FiTrendingUp,
  },
  {
    id: "social-media-management",
    number: "05",
    tag: "ORGANIC DISTRIBUTION",
    title: "End-to-End Social Media Management",
    tagline: "Turn passive followers into booked discovery calls on autopilot.",
    description:
      "Consistency wins on social media, but founders don't have time to script, edit, and post daily. We take over your entire content engine—from niche research and viral hook scripting to daily publishing, community management, and inbound DM funnels.",
    deliverables: [
      "Monthly Content Strategy & Viral Hook Scripting",
      "Complete Instagram, YouTube & LinkedIn Management",
      "Consistent Multi-Platform Scheduling & Publishing",
      "Profile Optimization & Bio-to-Lead Funnel Setup",
      "Active Community Engagement & Trend Hijacking",
      "Monthly Growth, Reach & Conversion Analytics",
    ],
    metric: "+45K Targeted Followers",
    turnaround: "Monthly Retainer",
    bestFor: "Founders, Personal Brands & B2B Companies",
    image: "/card.png",
    icon: FiShare2,
  },
];

const engagementModels = [
  {
    name: "Single Project Sprint",
    badge: "FIXED SCOPE",
    description:
      "Ideal for businesses needing a high-converting Next.js website, complete brand identity, or a one-time Technical SEO overhaul.",
    features: [
      "Clear milestones & fixed timeline",
      "100% On-Page & Technical SEO included",
      "Full source code & asset ownership",
      "30 days post-launch technical support",
    ],
    cta: "Get Project Quote",
    highlighted: false,
  },
  {
    name: "Monthly Growth Retainer",
    badge: "MOST POPULAR",
    description:
      "Our flagship package combining high-retention video editing, graphic design, social media management, and ongoing SEO/ads.",
    features: [
      "Dedicated creative + engineering squad",
      "Weekly video edits, creatives & SEO updates",
      "Direct WhatsApp & Slack communication",
      "Weekly ROI & performance reporting",
    ],
    cta: "Start Growth Retainer",
    highlighted: true,
  },
  {
    name: "Custom Enterprise Scale",
    badge: "TAILORED",
    description:
      "Built for funded startups and multi-city enterprises requiring custom SaaS platforms, programmatic SEO, and high-volume ad production.",
    features: [
      "Custom full-stack software architecture",
      "High-volume A/B tested video & static ads",
      "Priority turnaround & SLA guarantee",
      "Dedicated growth strategist & NDA",
    ],
    cta: "Book Strategy Call",
    highlighted: false,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Audit & Strategy",
    desc: "We audit your website speed, SEO gaps, and content retention to map out the highest-ROI opportunities.",
  },
  {
    step: "02",
    title: "Design & Scripting",
    desc: "We craft wireframes, visual systems, and viral hook scripts aligned with your exact brand positioning.",
  },
  {
    step: "03",
    title: "Production & Code",
    desc: "Our editors, designers, and Next.js engineers execute in parallel—shipping fast without cutting corners.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    desc: "We deploy, track real conversion data, and continuously optimize rankings, watch time, and ad ROAS.",
  },
];

const workShowcase = [
  {
    hashtag: "#VIDEOEDITING",
    title: "4.2M+ Views Reels Engine",
    client: "Aura D2C Brand",
    image: "/card.png",
    category: "Video Editing",
  },
  {
    hashtag: "#GRAPHICDESIGN",
    title: "Luxury Identity & Ad Kit",
    client: "Apex Fintech",
    image: "/banner.png",
    category: "Graphic Designing",
  },
  {
    hashtag: "#SOFTWAREDEV",
    title: "99/100 Next.js Platform",
    client: "Velox Tech",
    image: "/card.png",
    category: "Software",
  },
  {
    hashtag: "#SOCIALMEDIA",
    title: "90-Day Organic Scale",
    client: "Prime Media House",
    image: "/banner.png",
    category: "Social Media",
  },
];

const testimonials = [
  {
    name: "Rohan Kapoor",
    role: "Founder, Aura D2C",
    result: "4.2M+ Views",
    quote:
      "Inke video editing aur hooks ne hamare Instagram Reels ka retention double kar diya. Har deliverable crisp aur on-time hota hai.",
    initials: "RK",
  },
  {
    name: "Ananya Mehta",
    role: "Marketing Head, Velox Tech",
    result: "280% SEO Growth",
    quote:
      "Next.js rebuild aur 100% Technical SEO ke baad hamari organic leads 3 mahine mein triple ho gayi. Zero bloat, pure performance.",
    initials: "AM",
  },
  {
    name: "Siddharth Tiwari",
    role: "Director, Apex Fintech",
    result: "3.4x Ad CTR",
    quote:
      "Graphic design aur Meta ad creatives itne premium hain ki hamara cost-per-lead 40% drop ho gaya. Best agency investment.",
    initials: "ST",
  },
];

const serviceFaqs = [
  {
    q: "Can I combine Video Editing, Website Development, and SEO in one package?",
    a: "Yes. Most of our clients choose a combined Monthly Growth Retainer where we handle their Next.js website, Technical SEO, video editing, and social media under one unified strategy.",
  },
  {
    q: "How quickly can you start after we confirm a project?",
    a: "Onboarding takes less than 24 hours. Video editing and graphic design deliverables start within 48 hours, while custom software and SEO sprints kick off immediately after our discovery call.",
  },
  {
    q: "Will my website be 100% mobile-friendly and SEO-ready?",
    a: "Every website we build is mobile-first, achieves 95+ Core Web Vitals, and ships with semantic HTML, dynamic metadata, JSON-LD structured schema, and automated XML sitemaps.",
  },
  {
    q: "Do you provide revisions if we want tweaks in videos or designs?",
    a: "Yes, every deliverable includes 2 to 3 structured revision rounds so the final output matches your exact brand standards.",
  },
  {
    q: "Do I own 100% of the code, designs, and ad accounts?",
    a: "100%. You retain complete ownership of your GitHub repository, domain, database, brand files, and ad accounts with zero lock-in.",
  },
  {
    q: "How do we track progress and ROI?",
    a: "You get direct WhatsApp/Slack access to your project lead along with weekly performance reports tracking views, rankings, traffic, and qualified leads.",
  },
];

export default function ServicesPageClient() {
  const [activeWork, setActiveWork] = useState<string>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredWorks =
    activeWork === "All"
      ? workShowcase
      : workShowcase.filter((item) => item.category === activeWork);

  return (
    <div className="bg-[#080304] text-white overflow-x-clip">
      {/* =========================================================
          1. REDESIGNED FULL-WIDTH EDITORIAL HERO
      ========================================================= */}
      <section
        aria-labelledby="services-hero-heading"
        className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden border-b border-white/10"
      >
        {/* Architectural Grid + Ambient Fiery Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_65%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[440px] w-[820px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,77,21,0.24)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/15 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D15] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4D15]" />
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/90">
                Full-Stack Creative &amp; Growth Services
              </span>
            </motion.div>

            <motion.h1
              id="services-hero-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-[4.75rem] font-normal tracking-tight leading-[1.03] text-white"
            >
              Services Engineered to{" "}
              <span className="bg-gradient-to-r from-white via-orange-300 to-[#FF4D15] bg-clip-text text-transparent font-medium">
                Capture Attention &amp; Scale Revenue.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 text-sm sm:text-base lg:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed"
            >
              Everything your brand needs under one roof — high-retention video
              editing, luxury graphic design, custom Next.js software, 100%
              Technical SEO, and organic social media growth.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_28px_rgba(255,77,21,0.4)] group"
              >
                <span>Start Your Project</span>
                <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
              </Link>
              <Link
                href="#all-services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.04] hover:bg-white hover:text-black border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all duration-200"
              >
                <span>Explore All 5 Services</span>
              </Link>
            </motion.div>

            {/* Smooth Jump-Navigation Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              {detailedServices.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-4 py-2 rounded-full bg-white/[0.03] hover:bg-[#FF4D15]/15 border border-white/10 hover:border-[#FF4D15]/50 text-[11px] sm:text-xs font-medium text-white/75 hover:text-white transition-all"
                >
                  <span className="font-mono text-[#FF4D15] mr-1.5">
                    {s.number}
                  </span>
                  {s.title.split(" ").slice(0, 2).join(" ")}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Bottom Hero Metrics Strip */}
          <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {heroMetrics.map((m) => (
              <div key={m.label} className="text-center lg:text-left">
                <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {m.value}
                </p>
                <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.16em] text-white/50">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          2. DEEP-DIVE SCROLLABLE SERVICE SHOWCASE (ALL 5 SERVICES)
      ========================================================= */}
      <section
        id="all-services"
        aria-labelledby="deep-dive-heading"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Deep-Dive Capabilities
              </span>
            </div>
            <h2
              id="deep-dive-heading"
              className="text-3xl sm:text-5xl font-normal tracking-tight leading-[1.06] text-white"
            >
              Built for Brands That Refuse{" "}
              <span className="text-white/50">Average Results.</span>
            </h2>
          </div>

          <div className="space-y-8 sm:space-y-10">
            {detailedServices.map((service, idx) => {
              const Icon = service.icon;
              const isReversed = idx % 2 === 1;

              return (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55 }}
                  className="scroll-mt-24 rounded-[2rem] border border-white/10 hover:border-[#FF4D15]/45 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-6 sm:p-10 lg:p-12 transition-colors duration-300 shadow-[0_16px_50px_rgba(0,0,0,0.5)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Content Side */}
                    <div
                      className={`lg:col-span-7 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3 mb-5">
                        <span className="w-11 h-11 rounded-2xl bg-[#FF4D15]/15 border border-[#FF4D15]/30 text-[#FF4D15] flex items-center justify-center">
                          <Icon className="text-xl" />
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
                          {service.number} / {service.tag}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm sm:text-base font-medium text-white/90">
                        {service.tagline}
                      </p>

                      <p className="mt-4 text-xs sm:text-sm text-white/70 leading-relaxed">
                        {service.description}
                      </p>

                      {/* 6 Deliverables Grid */}
                      <ul className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/85"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#FF4D15]/20 text-[#FF4D15] flex items-center justify-center shrink-0 mt-0.5">
                              <FiCheck className="text-[10px]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Action Row */}
                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                          href="/get-quote"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_6px_20px_rgba(255,77,21,0.35)] group"
                        >
                          <span>Get a Quote for {service.title.split(" ")[0]}</span>
                          <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
                        </Link>
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
                          <FiClock className="text-[#FF4D15]" />
                          {service.turnaround}
                        </span>
                      </div>
                    </div>

                    {/* Visual & Metadata Spotlight Side */}
                    <div
                      className={`lg:col-span-5 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="relative rounded-[1.5rem] overflow-hidden border border-white/15 bg-black">
                        <div className="relative h-64 sm:h-72 w-full">
                          <Image
                            src={service.image}
                            alt={`${service.title} by Yash Digital Agency`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover object-center"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"
                          />
                          <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FF4D15] text-white text-[11px] font-bold shadow-lg">
                            {service.metric}
                          </span>
                        </div>

                        <div className="p-5 bg-[#100607] border-t border-white/10 flex items-center justify-between gap-4">
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/45">
                              Ideal For
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                              {service.bestFor}
                            </p>
                          </div>
                          <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#FF4D15] shrink-0">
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
      </section>

      {/* =========================================================
          3. ENGAGEMENT MODELS (HOW YOU CAN HIRE US)
      ========================================================= */}
      <section
        aria-labelledby="packages-heading"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10 bg-[#0d0506]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
              Flexible Partnerships
            </span>
            <h2
              id="packages-heading"
              className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-white"
            >
              Engagement Models Built{" "}
              <span className="text-white/50">Around Your Goals.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {engagementModels.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[1.75rem] p-7 sm:p-8 flex flex-col justify-between border transition-all ${
                  plan.highlighted
                    ? "border-[#FF4D15] bg-gradient-to-b from-[#1e0c0d] to-[#0f0607] shadow-[0_16px_50px_rgba(255,77,21,0.18)]"
                    : "border-white/10 bg-[#140a0b]"
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest ${
                      plan.highlighted
                        ? "bg-[#FF4D15] text-white"
                        : "bg-white/[0.06] text-white/75"
                    }`}
                  >
                    {plan.badge}
                  </span>

                  <h3 className="mt-5 text-2xl font-semibold text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {plan.description}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-white/10 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85"
                      >
                        <FiCheck className="text-[#FF4D15] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/get-quote"
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-[#FF4D15] hover:bg-[#ff5e2b] text-white shadow-[0_8px_24px_rgba(255,77,21,0.35)]"
                      : "bg-white/[0.06] hover:bg-white hover:text-black text-white border border-white/15"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <FiArrowUpRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. 4-STEP EXECUTION WORKFLOW
      ========================================================= */}
      <section
        aria-labelledby="workflow-heading"
        className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
              How We Deliver
            </span>
            <h2
              id="workflow-heading"
              className="mt-2 text-3xl sm:text-4xl font-normal tracking-tight text-white"
            >
              From Audit to Scale in 4 Clear Steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/10 bg-[#120708] p-6"
              >
                <span className="text-3xl font-black font-mono text-white/20">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. INTERACTIVE #HASHTAG WORKS SHOWCASE
      ========================================================= */}
      <section
        id="works"
        aria-labelledby="works-showcase-heading"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Selected Portfolio
              </span>
              <h2
                id="works-showcase-heading"
                className="mt-2 text-3xl sm:text-5xl font-normal tracking-tight text-white"
              >
                Recent Client Works
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Video Editing", "Graphic Designing", "Software", "Social Media"].map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveWork(tab)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                      activeWork === tab
                        ? "bg-[#FF4D15] text-white border-[#FF4D15]"
                        : "bg-white/[0.03] text-white/75 border-white/10 hover:border-white/30"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredWorks.map((work) => (
              <article
                key={work.hashtag}
                className="group rounded-3xl border border-white/10 hover:border-[#FF4D15]/50 bg-[#120708] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div className="relative h-56 w-full overflow-hidden bg-black">
                  <Image
                    src={work.image}
                    alt={`${work.title} — ${work.category} by Yash Digital`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white/[0.06] text-[10px] font-mono font-bold tracking-wider text-[#FF4D15]">
                    {work.hashtag}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-white group-hover:text-[#FF4D15] transition-colors">
                    {work.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/55">{work.client}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. CLIENT TRUST & VERIFIED TESTIMONIALS
      ========================================================= */}
      <section
        aria-labelledby="services-testimonials-heading"
        className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-white/10 bg-[#0d0506]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
                <FiShield /> Verified Client Trust
              </span>
              <h2
                id="services-testimonials-heading"
                className="mt-2 text-3xl sm:text-5xl font-normal tracking-tight text-white"
              >
                What Our Clients Say
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="rounded-[1.75rem] border border-white/10 bg-[#140a0b] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#FF4D15]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar key={i} className="fill-current text-xs" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-[#FF4D15]/15 text-[#FF4D15]">
                      {t.result}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-xs font-bold">
                    {t.initials}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {t.name}
                    </h3>
                    <p className="text-[11px] text-white/55">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          7. SERVICE-SPECIFIC FAQs + FINAL CTA
      ========================================================= */}
      <section
        aria-labelledby="services-faq-heading"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-4xl mx-auto mb-20">
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
              Common Questions
            </span>
            <h2
              id="services-faq-heading"
              className="mt-2 text-3xl sm:text-4xl font-normal tracking-tight text-white"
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
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isOpen
                      ? "border-[#FF4D15]/50 bg-[#140a0b]"
                      : "border-white/10 bg-[#0e0607]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-sm sm:text-base font-medium text-white">
                      {faq.q}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0 text-[#FF4D15]">
                      {isOpen ? <FiMinus className="text-xs" /> : <FiPlus className="text-xs" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10">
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

        {/* Final Conversion Banner */}
        <div className="max-w-[1440px] mx-auto rounded-[2rem] border border-white/15 bg-gradient-to-r from-[#1c0b0d] via-[#120708] to-[#1c0b0d] p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
              Ready to Scale?
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white">
              Let&apos;s Build Your Custom Growth Package Today.
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-white/70">
              Book a free 15-minute audit covering your video retention,
              website speed, and Technical SEO roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/get-quote"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_8px_24px_rgba(255,77,21,0.35)] group"
            >
              <span>Start Your Project</span>
              <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white hover:text-black border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}