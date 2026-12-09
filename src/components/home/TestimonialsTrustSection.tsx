"use client";

import { motion } from "framer-motion";
import {
  FiStar,
  FiCheckCircle,
  FiTrendingUp,
  FiShield,
  FiClock,
} from "react-icons/fi";

const trustedBrands = [
  { name: "NEXA STUDIO", sub: "MEDIA & FILMS" },
  { name: "VELOX TECH", sub: "SAAS SOLUTIONS" },
  { name: "KASHI LOGISTICS", sub: "SUPPLY CHAIN" },
  { name: "AURA D2C", sub: "LIFESTYLE BRAND" },
  { name: "APEX FINTECH", sub: "FINANCIAL SERVICES" },
  { name: "PRIME MEDIA", sub: "DIGITAL NETWORK" },
  { name: "LUXE LIVING", sub: "INTERIOR & DECOR" },
  { name: "HERITAGE CARE", sub: "HEALTHCARE" },
  { name: "URBAN CRAFT", sub: "E-COMMERCE" },
  { name: "SOLARIS ENERGY", sub: "CLEAN TECH" },
  { name: "KASHI STEEL", sub: "MANUFACTURING" },
  { name: "ROYAL JEWELS", sub: "LUXURY RETAIL" },
];

const testimonials = [
  {
    id: 1,
    name: "Rohan Kapoor",
    role: "Founder, Aura D2C",
    service: "Video Editing & Reels",
    result: "4.2M+ Views in 60 Days",
    quote:
      "Inke video editors ne hamare Instagram Reels aur YouTube Shorts ka retention 32% se seedha 70%+ pahuncha diya. Sound design aur pacing bilkul top-tier hai.",
    initials: "RK",
  },
  {
    id: 2,
    name: "Ananya Mehta",
    role: "Marketing Head, Velox Tech",
    service: "Software & Technical SEO",
    result: "280% Organic Traffic",
    quote:
      "Yash Digital ne hamari purani slow website ko Next.js aur MongoDB par rebuild kiya. 99/100 Core Web Vitals aur proper Technical SEO ke baad 3 mahine mein leads triple ho gayi.",
    initials: "AM",
  },
  {
    id: 3,
    name: "Siddharth Tiwari",
    role: "Director, Apex Fintech",
    service: "Graphic Designing & Ads",
    result: "3.4x Higher Ad CTR",
    quote:
      "Brand identity aur Meta ad creatives itne clean aur luxury lagte hain ki hamara cost-per-lead 40% kam ho gaya. Zero generic templates, har design custom hai.",
    initials: "ST",
  },
  {
    id: 4,
    name: "Vikram Malhotra",
    role: "CEO, Prime Media House",
    service: "Social Media Management",
    result: "+45K Targeted Followers",
    quote:
      "Scripting se lekar daily posting aur analytics tak sab kuch smooth chalta hai. Ab humein content ki tension nahi rehti aur har hafte inbound client calls aati hain.",
    initials: "VM",
  },
  {
    id: 5,
    name: "Neha Sharma",
    role: "Co-Founder, Luxe Living",
    service: "Digital Marketing & SEO",
    result: "4.6x Paid ROAS",
    quote:
      "Performance marketing aur On-Page SEO dono ek hi team handle karti hai, isliye funnel mein koi gap nahi rehta. Har rupee ka clear ROI report milta hai.",
    initials: "NS",
  },
  {
    id: 6,
    name: "Arjun Verma",
    role: "Operations Lead, Kashi Logistics",
    service: "Custom Software Dev",
    result: "60% Faster Workflows",
    quote:
      "Hamara custom MERN dashboard aur automated lead portal time par deliver hua. Clean code, zero bugs, aur post-launch support bhi bahut responsive hai.",
    initials: "AV",
  },
];

export default function TestimonialsTrustSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="trusted-brands-heading"
      className="relative w-full bg-[#F8FAFC] text-[#0F172A] py-12 sm:py-16 px-4 sm:px-6 lg:px-10 overflow-hidden border-t border-slate-200/80"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* =========================================================
            1. 150+ BUSINESSES TRUST LOGO GRID (Exact Reference Layout)
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-9"
        >
          <h2
            id="trusted-brands-heading"
            className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.15] text-[#0F172A]"
          >
            150+ Businesses Trust Yash Digital —
            <span className="block mt-1 text-[#EF2326]">
              India&apos;s Full-Stack Digital Growth Agency
            </span>
          </h2>

          {/* Short Signature Red Underline Accent */}
          <div
            aria-hidden="true"
            className="mt-4 mx-auto h-1 w-14 rounded-full bg-gradient-to-r from-[#EF2326] to-orange-400"
          />
        </motion.div>

        {/* 6x2 Clean White Brand Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4 mb-14">
          {trustedBrands.map((brand, idx) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="group h-24 sm:h-28 rounded-2xl bg-white border border-slate-200/85 hover:border-[#EF2326]/40 shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] flex flex-col items-center justify-center p-4 text-center transition-all duration-300 select-none"
            >
              <span className="text-xs sm:text-sm font-extrabold tracking-[0.14em] text-slate-500 group-hover:text-[#0F172A] transition-colors">
                {brand.name}
              </span>
              <span className="mt-1 text-[9px] font-mono font-semibold tracking-[0.16em] text-slate-400 group-hover:text-[#EF2326] transition-colors">
                {brand.sub}
              </span>
            </motion.div>
          ))}
        </div>

        {/* =========================================================
            2. CLIENT REVIEWS HEADER + VERIFIED RATING SUMMARY BAR
        ========================================================= */}
        <div className="pt-10 border-t border-slate-200/80">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                  Verified Client Reviews
                </span>
              </div>

              <h2
                id="testimonials-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
              >
                Real Results.{" "}
                <span className="text-[#EF2326]">Verified Client Trust.</span>
              </h2>
            </div>

            {/* Compact Verified Rating Summary Pill */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 rounded-2xl bg-white border border-slate-200/90 px-4 py-3 shadow-xs">
              <div className="flex items-center gap-2.5 pr-3 sm:border-r border-slate-200">
                <span className="text-2xl font-extrabold text-[#0F172A]">
                  4.9
                </span>
                <div>
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    aria-label="4.9 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} className="fill-current text-xs" />
                    ))}
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                    150+ Client Reviews
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <FiShield className="text-[#EF2326]" /> 96% Retention
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiClock className="text-emerald-600" /> &lt;24h Support
                </span>
              </div>
            </div>
          </div>

          {/* =========================================================
              3. 6-CARD CLIENT TESTIMONIALS GRID
          ========================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group rounded-2xl border border-slate-200/90 hover:border-[#EF2326]/45 bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_38px_rgba(15,23,42,0.09)] hover:-translate-y-1"
              >
                <div>
                  {/* Top Row: 5 Gold Stars + Red ROI Result Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="flex items-center gap-0.5 text-amber-400"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar key={i} className="fill-current text-sm" />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[10px] font-bold text-[#EF2326]">
                      <FiTrendingUp className="text-[11px]" />
                      {item.result}
                    </span>
                  </div>

                  {/* Review Quote */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Bottom Client Footer */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-full bg-[#0F172A] group-hover:bg-[#EF2326] text-white flex items-center justify-center text-xs font-bold shrink-0 transition-colors duration-300">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5 truncate">
                        <span className="truncate">{item.name}</span>
                        <FiCheckCircle
                          className="text-emerald-500 text-xs shrink-0"
                          title="Verified Client"
                        />
                      </h3>
                      <p className="text-[11px] text-slate-500 truncate">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600 shrink-0">
                    {item.service}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}