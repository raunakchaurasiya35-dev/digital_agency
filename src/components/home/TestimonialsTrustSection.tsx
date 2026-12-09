"use client";

import { motion } from "framer-motion";
import { FiStar, FiShield, FiCheckCircle, FiTrendingUp, FiClock } from "react-icons/fi";

const trustStats = [
  { value: "100+", label: "Projects Delivered", icon: FiCheckCircle },
  { value: "4.9 / 5", label: "Average Client Rating", icon: FiStar },
  { value: "96%", label: "Client Retention Rate", icon: FiShield },
  { value: "< 24h", label: "Average Response Time", icon: FiClock },
];

const trustedBrands = [
  "NEXA STUDIO",
  "VELOX TECH",
  "KASHI ENTERPRISES",
  "AURA D2C",
  "APEX FINTECH",
  "PRIME MEDIA",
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
    result: "280% Organic Traffic Growth",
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
    result: "60% Faster Operations",
    quote:
      "Hamara custom MERN dashboard aur automated lead portal time par deliver hua. Clean code, zero bugs, aur post-launch support bhi bahut responsive hai.",
    initials: "AV",
  },
];

export default function TestimonialsTrustSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full bg-[#080304] text-white py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden border-t border-white/10"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-[360px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,77,21,0.1)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* 1. CLIENT TRUST METRICS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {trustStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {stat.value}
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-[#FF4D15]/15 text-[#FF4D15] flex items-center justify-center">
                    <Icon className="text-base" />
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] text-white/55">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </motion.div>

        {/* 2. TRUSTED BY BRANDS STRIP */}
        <div className="mb-16 py-6 border-y border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45 shrink-0">
            Trusted By Ambitious Brands
          </span>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-8 gap-y-3">
            {trustedBrands.map((brand) => (
              <span
                key={brand}
                className="text-xs sm:text-sm font-bold tracking-[0.22em] text-white/40 hover:text-white/90 transition-colors select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* 3. TESTIMONIALS HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Client Testimonials
              </span>
            </div>

            <h2
              id="testimonials-heading"
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight leading-[1.06] text-white"
            >
              Real Results.{" "}
              <span className="text-white/50">Verified Client Trust.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-white/70 max-w-sm lg:text-right leading-relaxed">
            Founders, creators, and growing enterprises trust Yash Digital for
            consistent execution, transparent reporting, and measurable ROI.
          </p>
        </motion.div>

        {/* 4. TESTIMONIALS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group rounded-[1.75rem] border border-white/10 hover:border-[#FF4D15]/45 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-[0_12px_35px_rgba(0,0,0,0.45)]"
            >
              <div>
                {/* Stars + ROI Badge */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div
                    className="flex items-center gap-1 text-[#FF4D15]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} className="fill-current text-xs" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FF4D15]/15 border border-[#FF4D15]/30 text-[10px] font-semibold text-[#FF4D15]">
                    <FiTrendingUp className="text-[11px]" />
                    {item.result}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Client Info */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-xs font-bold text-white shrink-0">
                    {item.initials}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-white/55">{item.role}</p>
                  </div>
                </div>

                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 text-right">
                  {item.service}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}