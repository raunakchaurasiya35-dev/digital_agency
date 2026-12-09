"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiTrendingUp } from "react-icons/fi";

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
    href: "/get-quote",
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
    image: "/card.png",
    alt: "Luxury graphic designing and branding portfolio work by Yash Digital",
    href: "/get-quote",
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
    href: "/get-quote",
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
    image: "/card.png",
    alt: "Organic social media management and growth campaign by Yash Digital",
    href: "/get-quote",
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
    href: "/get-quote",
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
    image: "/card.png",
    alt: "Custom MERN stack software dashboard developed by Yash Digital",
    href: "/get-quote",
  },
];

export default function OurWorksSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="our-works"
      aria-labelledby="our-works-heading"
      className="relative w-full bg-[#080304] text-white py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden border-t border-white/10"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,77,21,0.1)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Header + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Selected Works
              </span>
            </div>

            <h2
              id="our-works-heading"
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight leading-[1.06] text-white"
            >
              Work That Drives{" "}
              <span className="text-white/50">Real Revenue.</span>
            </h2>
          </motion.div>

          {/* Accessible Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-2"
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
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border ${
                    isActive
                      ? "bg-[#FF4D15] text-white border-[#FF4D15] shadow-[0_6px_20px_rgba(255,77,21,0.35)]"
                      : "bg-white/[0.03] text-white/75 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group rounded-[1.75rem] border border-white/10 hover:border-[#FF4D15]/50 bg-gradient-to-b from-[#140a0b] to-[#0b0506] overflow-hidden flex flex-col justify-between transition-colors duration-300 shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
              >
                <div>
                  {/* Project Visual */}
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-black">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#140a0b] via-black/25 to-transparent"
                    />

                    {/* Top Left Category Pill */}
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-[0.14em] text-white/90">
                      {project.category}
                    </span>

                    {/* Top Right ROI Metric Pill */}
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4D15] text-white text-[10px] font-bold tracking-wide shadow-md">
                      <FiTrendingUp className="text-xs" />
                      {project.metric}
                    </span>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 sm:p-7">
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/45">
                      {project.client}
                    </p>

                    <h3 className="mt-2 text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-[#FF4D15] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Deliverable Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-6 sm:px-7 py-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={project.href}
                    aria-label={`Start a similar ${project.category} project`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white group-hover:text-[#FF4D15] transition-colors"
                  >
                    <span>Start Similar Project</span>
                    <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                  <span className="text-[11px] font-mono text-white/35">
                    Case Study
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}