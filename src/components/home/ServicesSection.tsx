"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiVideo,
  FiPenTool,
  FiCode,
  FiSearch,
  FiTrendingUp,
  FiShare2,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiTarget,
  FiZap,
  FiAward,
  FiLayers,
} from "react-icons/fi";
import type { ServiceDetail } from "@/data/servicesData";

type FilterTab = "All" | "Creative" | "Engineering" | "Growth";

interface ServiceItem {
  id: string;
  badge: string;
  filter: Exclude<FilterTab, "All">;
  title: string;
  description: string;
  deliverables: string[];
  outcome: string;
  outcomeIcon: React.ElementType;
  icon: React.ElementType;
  image: string;
  alt: string;
  href: string;
}

const fallbackServices: ServiceItem[] = [
  {
    id: "video-editing",
    badge: "POST-PRODUCTION",
    filter: "Creative",
    title: "Video Editing & Motion Graphics",
    description:
      "High-retention Instagram Reels, YouTube documentaries, and performance video ads engineered with crisp sound design and cinematic pacing to maximize watch time.",
    deliverables: [
      "Viral 4K Reels & Shorts",
      "YouTube Long-Form Edits",
      "Motion Graphics & SFX",
      "High-ROAS Video Ads",
    ],
    outcome: "72% Avg. Retention",
    outcomeIcon: FiZap,
    icon: FiVideo,
    image: "/vedio.png",
    alt: "High-retention video editing, Reels, and motion graphics services by Yash Digital Agency",
    href: "/services#video-editing",
  },
  {
    id: "graphic-designing",
    badge: "VISUAL IDENTITY",
    filter: "Creative",
    title: "Graphic Designing & Branding",
    description:
      "Scroll-stopping brand identities, high-CTR YouTube thumbnails, and conversion-focused ad creatives that elevate brand trust and lower ad costs.",
    deliverables: [
      "Logo & Brand Systems",
      "High-CTR Thumbnails",
      "Meta & Google Creatives",
      "UI/UX & Pitch Decks",
    ],
    outcome: "3.4x Higher Ad CTR",
    outcomeIcon: FiAward,
    icon: FiPenTool,
    image: "/graphic.png",
    alt: "Luxury graphic designing, branding, and ad creatives by Yash Digital Agency",
    href: "/services#graphic-designing",
  },
  {
    id: "software-development",
    badge: "WEB & SOFTWARE",
    filter: "Engineering",
    title: "Software & Web Development",
    description:
      "Lightning-fast Next.js websites, custom MERN stack web apps, and scalable e-commerce platforms built for 99/100 Core Web Vitals and zero downtime.",
    deliverables: [
      "Next.js & React Websites",
      "Full-Stack MERN Apps",
      "Admin & CRM Panels",
      "API & Payment Setup",
    ],
    outcome: "99/100 Speed Score",
    outcomeIcon: FiLayers,
    icon: FiCode,
    image: "/software.png",
    alt: "Custom Next.js and MERN stack software and web development by Yash Digital Agency",
    href: "/services#software-development",
  },
  {
    id: "digital-marketing-seo",
    badge: "SEARCH & AI",
    filter: "Growth",
    title: "SEO & AI Search (AEO)",
    description:
      "Dominate Google Page 1 rankings and next-gen AI search visibility with 100% On-Page SEO, JSON-LD schema, and programmatic local search pages.",
    deliverables: [
      "Google #1 Rank Focus",
      "100% Technical SEO",
      "Local & Map Pack Boost",
      "AI Overview & AEO Ready",
    ],
    outcome: "High-Intent Leads",
    outcomeIcon: FiTarget,
    icon: FiSearch,
    image: "/seo.png",
    alt: "100% On-Page SEO, Technical SEO, and AI Search Optimization by Yash Digital Agency",
    href: "/services#digital-marketing",
  },
  {
    id: "paid-advertising",
    badge: "PAID ADVERTISING",
    filter: "Growth",
    title: "Google & Meta Ads (PPC)",
    description:
      "Stop wasting ad budgets on vanity clicks. We engineer hyper-targeted Meta and Google PPC campaigns focused on lowest cost-per-lead and predictable ROI.",
    deliverables: [
      "ROI-Focused Ad Funnels",
      "High-Intent Lead Flow",
      "Advantage+ Meta Setup",
      "Live ROI Reporting",
    ],
    outcome: "Predictable Leads",
    outcomeIcon: FiTrendingUp,
    icon: FiTrendingUp,
    image: "/add.png",
    alt: "Google Ads and Meta PPC performance marketing campaigns by Yash Digital Agency",
    href: "/services#paid-advertising",
  },
  {
    id: "social-media-management",
    badge: "VIRAL GROWTH",
    filter: "Growth",
    title: "Social Media Management",
    description:
      "Build brand authority and turn passive followers into inbound clients with viral hook scripting, consistent scheduling, and active community management.",
    deliverables: [
      "Monthly Content Scripts",
      "Instagram & YouTube",
      "Consistent Publishing",
      "DM-to-Lead Funnels",
    ],
    outcome: "Brand Authority",
    outcomeIcon: FiAward,
    icon: FiShare2,
    image: "/social.png",
    alt: "End-to-end social media management and organic brand growth by Yash Digital Agency",
    href: "/services#social-media-management",
  },
];

const filterTabs: FilterTab[] = ["All", "Creative", "Engineering", "Growth"];

function iconForService(slug: string): React.ElementType {
  if (slug.includes("video")) return FiVideo;
  if (slug.includes("graphic") || slug.includes("design")) return FiPenTool;
  if (slug.includes("software") || slug.includes("website")) return FiCode;
  if (slug.includes("seo") || slug.includes("search")) return FiSearch;
  if (slug.includes("social")) return FiShare2;
  return FiTrendingUp;
}

function filterForService(slug: string): ServiceItem["filter"] {
  if (slug.includes("software") || slug.includes("website")) return "Engineering";
  if (slug.includes("video") || slug.includes("graphic") || slug.includes("design")) {
    return "Creative";
  }
  return "Growth";
}

export default function ServicesSection({
  serviceRecords,
}: {
  serviceRecords: ServiceDetail[];
}) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const services: ServiceItem[] = serviceRecords.length
    ? serviceRecords.map((service) => {
    const Icon = iconForService(service.slug);
    return {
      id: service.slug,
      badge: service.badge,
      filter: filterForService(service.slug),
      title: service.shortTitle,
      description: service.wheelDesc,
      deliverables: service.deliverables.map((item) => item.title),
      outcome: `${service.topStatValue} ${service.topStatLabel}`,
      outcomeIcon: FiAward,
      icon: Icon,
      image: service.image,
      alt: service.alt,
      href: `/services/${service.slug}`,
    };
  })
    : fallbackServices;

  const visibleServices =
    activeTab === "All"
      ? services
      : services.filter((item) => item.filter === activeTab);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full bg-[#F8FAFC] text-[#0F172A] py-14 sm:py-20 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Subtle Ambient Light-Theme Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[320px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(239,35,38,0.06)_0%,rgba(147,197,253,0.09)_45%,transparent_75%)] blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* =====================================================
            CENTERED EDITORIAL HEADER
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEE2E2]/80 border border-[#FECACA] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
              High-Impact Digital Services
            </span>
          </div>

          <h2
            id="services-heading"
            className="text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
          >
            Creative &amp; Tech Services Built for{" "}
            <span className="block mt-1 text-[#EF2326]">
              Maximum Business Growth
            </span>
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From high-retention video editing and luxury branding to custom
            Next.js software and 100% Technical SEO — we engineer end-to-end
            digital systems that scale your revenue.
          </p>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter agency services"
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs"
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#EF2326] text-white shadow-[0_6px_16px_rgba(239,35,38,0.28)]"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {tab === "All" ? `All Services (${services.length})` : tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* =====================================================
            3-COLUMN PRO SERVICE CARDS GRID (Exact 16:9 Image Fit)
        ===================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service, index) => {
            const Icon = service.icon;
            const OutcomeIcon = service.outcomeIcon;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group bg-white rounded-[1.6rem] border border-slate-200/90 hover:border-[#EF2326]/45 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_22px_50px_rgba(15,23,42,0.12)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Top 16:9 Full-Visibility Visual Banner */}
                  <Link
                    href={service.href}
                    aria-label={`View ${service.title} details`}
                    className="block relative w-full aspect-[16/9] overflow-hidden bg-[#0B1120] border-b border-slate-100"
                  >
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      quality={95}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                    />

                    {/* Minimal Bottom Edge Scrim so Image Artwork Stays 100% Bright & Crisp */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/45 to-transparent"
                    />

                    {/* Top-Left Sleek Category Pill */}
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EF2326]" />
                      {service.badge}
                    </span>

                    {/* Bottom-Right Floating White Icon Box */}
                    <span className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm shadow-[0_8px_20px_rgba(15,23,42,0.22)] border border-slate-100 text-[#EF2326] group-hover:bg-[#EF2326] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <Icon className="text-lg" />
                    </span>
                  </Link>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 pb-4">
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#EF2326] transition-colors">
                      <Link href={service.href}>{service.title}</Link>
                    </h3>

                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Inset 2x2 Deliverables Box */}
                    <ul className="mt-4 rounded-xl bg-[#F8FAFC] border border-slate-100 p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#EF2326] text-white flex items-center justify-center shrink-0">
                            <FiCheck className="text-[10px] stroke-[3]" />
                          </span>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Bottom Action Footer */}
                <div className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <OutcomeIcon className="text-[#EF2326] text-sm shrink-0" />
                    <span>{service.outcome}</span>
                  </span>

                  <Link
                    href="/contact"
                    aria-label={`Get quote for ${service.title}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F172A] hover:bg-[#EF2326] text-white text-xs font-bold transition-all duration-200 shadow-xs group/btn"
                  >
                    <span>Get Quote</span>
                    <FiArrowRight className="text-sm group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* =====================================================
            BOTTOM VIEW ALL SERVICES PILL
        ===================================================== */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-slate-200 hover:border-[#0F172A] text-xs sm:text-sm font-bold shadow-sm transition-all duration-200 group"
          >
            <span>View All Services &amp; Details</span>
            <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}