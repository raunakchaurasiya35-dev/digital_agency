"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiVideo,
  FiPenTool,
  FiCode,
  FiTrendingUp,
  FiShare2,
  FiArrowUpRight,
  FiCheck,
} from "react-icons/fi";

const services = [
  {
    id: "video-editing",
    number: "01",
    category: "POST-PRODUCTION",
    title: "Video Editing & Motion Graphics",
    description:
      "High-retention Instagram Reels, YouTube documentaries, commercial ad edits, and cinematic color grading engineered to maximize watch time and conversions.",
    deliverables: [
      "Short-Form Reels & Shorts",
      "YouTube Long-Form & Documentaries",
      "Sound Design & Motion Graphics",
      "High-ROAS Performance Video Ads",
    ],
    href: "/services/video-editing",
    icon: FiVideo,
    colSpan: "lg:col-span-7",
    featured: true,
  },
  {
    id: "graphic-designing",
    number: "02",
    category: "VISUAL IDENTITY",
    title: "Graphic Designing & Branding",
    description:
      "Scroll-stopping brand identities, high-CTR YouTube thumbnails, ad creatives, and clean UI/UX systems that make your brand look undeniably expensive.",
    deliverables: [
      "Complete Brand Identity & Logos",
      "High-CTR Thumbnails & Carousels",
      "Performance Ad Creatives",
      "UI/UX & Pitch Deck Design",
    ],
    href: "/services/graphic-designing",
    icon: FiPenTool,
    colSpan: "lg:col-span-5",
    featured: false,
  },
  {
    id: "software-development",
    number: "03",
    category: "ENGINEERING",
    title: "Software & Web Development",
    description:
      "Lightning-fast Next.js websites, custom MERN stack web apps, and scalable SaaS platforms built for 99/100 Core Web Vitals and zero downtime.",
    deliverables: [
      "Custom Next.js & React Websites",
      "Full-Stack MERN Applications",
      "E-Commerce & Admin Dashboards",
      "API & CRM Integrations",
    ],
    href: "/services/software-development",
    icon: FiCode,
    colSpan: "lg:col-span-4",
    featured: false,
  },
  {
    id: "digital-marketing",
    number: "04",
    category: "GROWTH & SEARCH",
    title: "Digital Marketing & SEO",
    description:
      "100% On-Page & Technical SEO, Google & Meta ad funnels, and data-driven growth campaigns designed to rank #1 and generate qualified leads daily.",
    deliverables: [
      "100% On-Page & Technical SEO",
      "Meta & Google Performance Ads",
      "Conversion Rate Optimization",
      "Programmatic & Local SEO",
    ],
    href: "/services/digital-marketing",
    icon: FiTrendingUp,
    colSpan: "lg:col-span-4",
    featured: false,
  },
  {
    id: "social-media-management",
    number: "05",
    category: "ORGANIC SCALE",
    title: "Social Media Management",
    description:
      "End-to-end content strategy, viral hook scripting, consistent multi-platform scheduling, and community management that turns followers into loyal buyers.",
    deliverables: [
      "Monthly Content Strategy & Scripts",
      "Instagram, YouTube & LinkedIn Growth",
      "Consistent Scheduling & Publishing",
      "Weekly Analytics & Reporting",
    ],
    href: "/services/social-media-management",
    icon: FiShare2,
    colSpan: "lg:col-span-4",
    featured: false,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full bg-[#080304] text-white py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden border-t border-white/10"
    >
      {/* Subtle Ambient Orange-Red Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[320px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,77,21,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Our Core Services
              </span>
            </div>

            <h2
              id="services-heading"
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight leading-[1.06] text-white"
            >
              Everything You Need to{" "}
              <span className="text-white/50">Build, Rank &amp; Scale.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="text-xs sm:text-sm text-white/70 max-w-sm lg:text-right leading-relaxed">
              From high-retention video editing to custom software and 100%
              Technical SEO — every service is engineered for measurable ROI.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#FF4D15] transition-colors group"
            >
              <span>View All Services</span>
              <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
                className={`${service.colSpan} group relative rounded-[1.75rem] border border-white/10 hover:border-[#FF4D15]/50 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.45)]`}
              >
                {/* Hover Radial Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[#FF4D15]/15 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative z-10">
                  {/* Top Row: Icon + Number/Category */}
                  <div className="flex items-center justify-between gap-4 mb-7">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 group-hover:bg-[#FF4D15] group-hover:border-[#FF4D15] text-[#FF4D15] group-hover:text-white flex items-center justify-center transition-all duration-300">
                      <Icon className="text-xl" />
                    </div>

                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-white/45 group-hover:text-white/80 transition-colors">
                      {service.number} / {service.category}
                    </span>
                  </div>

                  {/* Service Heading (SEO H3) & Description */}
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-white transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Deliverables List */}
                  <ul
                    className={`mt-6 pt-5 border-t border-white/10 grid gap-2.5 ${
                      service.featured ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs sm:text-[13px] text-white/80"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#FF4D15]/15 text-[#FF4D15] flex items-center justify-center shrink-0">
                          <FiCheck className="text-[10px]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Card Action Link */}
                <div className="relative z-10 mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <Link
                    href={service.href}
                    aria-label={`Explore ${service.title} services`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/90 group-hover:text-[#FF4D15] transition-colors"
                  >
                    <span>Explore {service.title.split(" ")[0]}</span>
                    <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>

                  <Link
                    href="/get-quote"
                    className="text-[11px] font-medium text-white/45 hover:text-white transition-colors"
                  >
                    Get Quote
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom High-Conversion Agency Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 rounded-[1.75rem] border border-white/10 bg-gradient-to-r from-[#1a0a0c] via-[#120708] to-[#1a0a0c] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
              Custom Growth Retainer
            </p>
            <h3 className="mt-1.5 text-lg sm:text-2xl font-medium text-white">
              Need Video Editing, Software &amp; Marketing Under One Roof?
            </h3>
          </div>

          <Link
            href="/get-quote"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_24px_rgba(255,77,21,0.35)] shrink-0 group"
          >
            <span>Build Custom Package</span>
            <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}