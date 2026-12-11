"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiArrowLeft,
  FiPlay,
  FiCheck,
  FiStar,
  FiPlus,
  FiMinus,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { servicesData, type ServiceDetail } from "@/data/servicesData";

interface Props {
  service: ServiceDetail;
}

export default function ServiceDetailClient({ service }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedOption, setSelectedOption] = useState(
    service.ctaSelectOptions[0]
  );
  const [contactInput, setContactInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);

  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      `Hi Yash Digital! I'm interested in ${service.shortTitle} (${selectedOption}).${
        contactInput ? ` Contact: ${contactInput}` : ""
      }`
    );

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContactInput("");
    }, 4000);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      {/* =========================================================
          1. HERO SECTION — MACOS FRAME + FLOATING STATS (Screenshot 1)
      ========================================================= */}
      <section
        aria-labelledby="service-detail-heading"
        className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-[#F1F5FF] via-[#F7F9FF] to-[#FCF4F6] border-b border-slate-200/70 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.28)_0%,transparent_72%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-20 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(252,165,165,0.2)_0%,transparent_72%)] blur-3xl"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto">
          {/* Subtle Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-slate-500"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#EF2326] transition-colors"
            >
              <FiArrowLeft className="text-xs" />
              <span>Home</span>
            </Link>
            <span>/</span>
            <Link
              href="/services"
              className="hover:text-[#EF2326] transition-colors"
            >
              Services
            </Link>
            <span>/</span>
            <span className="text-[#EF2326] font-bold">
              {service.shortTitle}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT: PILL BADGE, BOLD + RED ITALIC H1, COPY, 2 PILL CTAs, 3 TRUST PILLS */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 flex flex-col items-start"
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-xs text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#EF2326] mb-6">
                {service.badge}
              </span>

              <h1
                id="service-detail-heading"
                className="text-4xl sm:text-5xl xl:text-[3.7rem] font-extrabold tracking-tight leading-[1.08] text-[#0F172A]"
              >
                {service.headlineDark}{" "}
                <span className="italic text-[#EF2326] block sm:inline">
                  {service.headlineRedItalic}
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-base lg:text-[17px] text-slate-600 max-w-xl leading-relaxed">
                <strong className="text-[#0F172A] font-bold">
                  Yash Digital
                </strong>{" "}
                {service.heroDescription}
              </p>

              {/* 2 Pill CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                <a
                  href="#fast-track"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-bold transition-all shadow-[0_12px_28px_rgba(239,35,38,0.3)]"
                >
                  <span>{service.primaryCta}</span>
                </a>

                <a
                  href="#selected-works"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-[#0F172A] text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <FiPlay className="text-xs text-[#EF2326] fill-[#EF2326]" />
                  <span>{service.secondaryCta}</span>
                </a>
              </div>

              {/* 3 Crisp White Trust Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-800">
                  India · Global Delivery
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-800">
                  100+ Projects Delivered
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-800">
                  <FiStar className="text-amber-400 fill-amber-400 text-xs" />
                  4.9 Client Rating
                </span>
              </div>
            </motion.div>

            {/* RIGHT: MACOS DARK STUDIO MOCKUP + REAL 16:9 IMAGE + TIMELINE BARS + 2 FLOATING STAT CARDS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6 relative pt-5 pb-6 px-2 sm:px-6"
            >
              {/* Top-Right Floating White Stat Card */}
              <div className="absolute top-0 right-0 sm:right-2 z-20 rounded-2xl bg-white border border-slate-100 px-5 py-3.5 shadow-[0_18px_42px_rgba(15,23,42,0.12)]">
                <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-none">
                  {service.topStatValue}
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  {service.topStatLabel}
                </p>
              </div>

              {/* Dark macOS Window Frame */}
              <div className="relative rounded-[1.5rem] bg-[#0F172A] p-3.5 sm:p-4 shadow-[0_28px_70px_rgba(15,23,42,0.28)] border border-slate-800">
                <div className="flex items-center justify-between px-1 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                    <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                    <span className="w-3 h-3 rounded-full bg-[#22C55E]" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                    {service.turnaround}
                  </span>
                </div>

                {/* Real 16:9 Visual Frame */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#182235] border border-slate-800">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    priority
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Studio Timeline Color Bars */}
                <div className="mt-3.5 space-y-2 px-0.5">
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-5 h-2.5 rounded-full bg-[#EF2326]" />
                    <span className="col-span-3 h-2.5 rounded-full bg-[#F59E0B]" />
                    <span className="col-span-4 h-2.5 rounded-full bg-[#3B82F6]" />
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-3 h-2.5 rounded-full bg-[#3B82F6]" />
                    <span className="col-span-6 h-2.5 rounded-full bg-[#B91C1C]" />
                    <span className="col-span-3 h-2.5 rounded-full bg-[#F59E0B]" />
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 w-full" />
                </div>
              </div>

              {/* Bottom-Left Floating White Stat Card */}
              <div className="absolute bottom-0 left-0 sm:left-2 z-20 rounded-2xl bg-white border border-slate-100 px-5 py-3.5 shadow-[0_18px_42px_rgba(15,23,42,0.14)]">
                <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#EF2326] leading-none">
                  {service.bottomStatValue}
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-600">
                  {service.bottomStatLabel}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. 6-CARD FORMATS / DELIVERABLES GRID (Screenshot 2)
      ========================================================= */}
      <section
        id="deliverables"
        aria-labelledby="deliverables-heading"
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EF2326]">
              {service.deliverablesEyebrow}
            </p>
            <h2
              id="deliverables-heading"
              className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] text-[#0F172A]"
            >
              {service.deliverablesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.deliverables.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group rounded-2xl bg-white border border-slate-200/85 hover:border-[#EF2326]/40 p-6 sm:p-7 shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="w-10 h-10 rounded-xl bg-[#FEE2E2]/80 text-[#EF2326] group-hover:bg-[#EF2326] group-hover:text-white text-xs font-extrabold flex items-center justify-center transition-colors duration-300">
                    0{idx + 1}
                  </span>

                  <h3 className="mt-5 text-lg font-extrabold tracking-tight text-[#0F172A]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-[11px] font-bold">
                    {item.tag}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. SELECTED WORKS — 3 REAL CASE STUDY CARDS (Screenshot 3)
      ========================================================= */}
      <section
        id="selected-works"
        aria-labelledby="works-heading"
        className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC] border-y border-slate-200/80"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EF2326]">
                SELECTED WORKS
              </p>
              <h2
                id="works-heading"
                className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
              >
                Work That Drives Real Revenue
              </h2>
            </div>

            <Link
              href="/#our-works"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-slate-200 hover:border-[#0F172A] text-xs font-bold shadow-xs transition-all w-fit"
            >
              <span>View all case studies</span>
              <FiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.caseStudies.map((study, idx) => (
              <motion.article
                key={study.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group rounded-2xl bg-white border border-slate-200/85 hover:border-[#EF2326]/40 overflow-hidden shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Crisp 16:9 Real Thumbnail */}
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B1120] border-b border-slate-100">
                  <Image
                    src={study.image}
                    alt={`${study.title} — ${service.shortTitle} case study by Yash Digital`}
                    fill
                    quality={95}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FEE2E2]/80 text-[#EF2326] text-[10px] font-extrabold uppercase tracking-[0.14em]">
                      {study.tag}
                    </span>

                    <h3 className="mt-3.5 text-base sm:text-lg font-extrabold tracking-tight text-[#0F172A] leading-snug">
                      {study.title}
                    </h3>

                    <p className="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#EF2326]">
                      {study.result}
                    </p>

                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {study.desc}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. 4-STEP PROCESS + DARK 4-STAT IMPACT BANNER (Screenshot 4)
      ========================================================= */}
      <section
        aria-labelledby="process-heading"
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-11">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EF2326]">
              HOW WE DELIVER
            </p>
            <h2
              id="process-heading"
              className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
            >
              {service.processHeading}
            </h2>
          </div>

          {/* 4 Process Cards with Solid Dark Number Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/40 p-6 shadow-[0_6px_20px_rgba(15,23,42,0.03)] transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-[#0F172A] text-white text-xs font-extrabold flex items-center justify-center">
                  {idx + 1}
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Sleek Dark Rounded 4-Metric Banner */}
          <div className="mt-12 rounded-3xl bg-[#0F172A] px-6 sm:px-10 py-10 sm:py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center shadow-[0_20px_50px_rgba(15,23,42,0.18)]">
            {service.bannerStats.map((stat) => {
              const colorClass =
                stat.accent === "amber"
                  ? "text-[#F59E0B]"
                  : stat.accent === "red"
                  ? "text-[#EF2326]"
                  : "text-white";
              return (
                <div key={stat.label}>
                  <p
                    className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight ${colorClass}`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-slate-400">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Centered Spotlight Client Testimonial Card */}
          <div className="mt-12 max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 text-center shadow-[0_12px_36px_rgba(15,23,42,0.05)]">
            <div
              className="flex items-center justify-center gap-1 text-amber-400 mb-4"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar key={i} className="fill-current text-base" />
              ))}
            </div>

            <blockquote className="text-base sm:text-xl font-bold text-[#0F172A] leading-relaxed">
              &ldquo;{service.testimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-5">
              <p className="text-sm font-extrabold text-[#0F172A]">
                {service.testimonial.name}
              </p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                {service.testimonial.meta}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. DARK SPLIT CTA + INTERACTIVE QUICK-BRIEF FORM (Screenshot 5)
      ========================================================= */}
      <section
        id="fast-track"
        className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]"
      >
        <div className="max-w-[1320px] mx-auto rounded-[2rem] bg-[#0F172A] text-white p-7 sm:p-10 lg:p-14 shadow-[0_24px_65px_rgba(15,23,42,0.22)] border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Left Copy & 2 Pill Buttons */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/25 text-[10px] font-extrabold uppercase tracking-[0.16em] text-amber-400 mb-5">
              LIMITED MONTHLY SLOTS OPEN
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] text-white">
              {service.ctaHeadlineDark}{" "}
              <span className="italic text-[#EF2326]">
                {service.ctaHeadlineRedItalic}
              </span>
            </h2>

            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              {service.ctaSubcopy}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-bold transition-all shadow-[0_10px_25px_rgba(239,35,38,0.35)]"
              >
                Book Free Strategy Call
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#25D366] text-[#0F172A] hover:text-white text-xs sm:text-sm font-bold transition-all"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>

          {/* Right Crisp White Interactive Form Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white text-[#0F172A] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] mb-5">
                {service.ctaFormTitle}
              </h3>

              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-xs font-semibold text-slate-500 mb-1.5"
                  >
                    Service
                  </label>
                  <select
                    id="service-select"
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#EF2326] transition-colors"
                  >
                    {service.ctaSelectOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="service-contact-input"
                    className="block text-xs font-semibold text-slate-500 mb-1.5"
                  >
                    Email or WhatsApp
                  </label>
                  <input
                    id="service-contact-input"
                    type="text"
                    required
                    value={contactInput}
                    disabled={submitted}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder="you@brand.com / +91..."
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-sm font-bold transition-all shadow-[0_10px_24px_rgba(239,35,38,0.28)] cursor-pointer disabled:opacity-80"
                >
                  {submitted ? (
                    <>
                      <FiCheck className="text-base" />
                      <span>Audit Requested! Yash Will Reply Within 24h</span>
                    </>
                  ) : (
                    <span>{service.ctaButtonText}</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. SERVICE FAQS + OTHER WHEEL PILLARS SWITCHER
      ========================================================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-white border-t border-slate-200/80">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Service FAQs */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#EF2326]">
              FREQUENTLY ASKED
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] mb-6">
              {service.shortTitle} FAQs
            </h2>

            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? "border-[#EF2326]/50 bg-[#F8FAFC]"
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
                          <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60">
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

          {/* Quick Switcher for All Other 6 Hero Wheel Services */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/90 p-6">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#EF2326]">
                FULL-STACK ECOSYSTEM
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-[#0F172A] mb-4">
                Explore Other Growth Pillars
              </h3>

              <div className="space-y-2.5">
                {otherServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white hover:bg-[#FEF2F2] border border-slate-200/80 hover:border-[#FECACA] transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                        style={{ backgroundColor: rel.wheelColor }}
                      >
                        {rel.wheelNum}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#EF2326] truncate transition-colors">
                          {rel.shortTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {rel.turnaround}
                        </p>
                      </div>
                    </div>
                    <FiArrowUpRight className="text-slate-400 group-hover:text-[#EF2326] shrink-0 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}