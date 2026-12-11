"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiMessageCircle,
  FiSend,
  FiShield,
  FiZap,
} from "react-icons/fi";
import type { ContactSettings } from "@/lib/content";

const serviceOptions = [
  "Video Editing & Reels",
  "Graphic Designing",
  "Next.js / Software Dev",
  "SEO & Paid Ads",
  "Social Media Management",
  "Full Growth Package",
];

const nextSteps = [
  {
    num: "01",
    title: "24-Hour Direct Response",
    desc: "Yash Tripathi or our lead strategist reviews your brief and replies within 1 business day.",
  },
  {
    num: "02",
    title: "Free 15-Min Discovery Audit",
    desc: "We pinpoint quick wins across your video retention, website speed, and Technical SEO.",
  },
  {
    num: "03",
    title: "Clear Execution Roadmap",
    desc: "You receive a structured scope, delivery timeline, and milestones with zero hidden terms.",
  },
];

export default function ContactClient({
  settings,
}: {
  settings: ContactSettings;
}) {
  const primaryPhone = settings.phones[0];
  const secondaryPhone = settings.phones[1] ?? primaryPhone;
  const primaryEmail = settings.emails[0];
  const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
  const addressMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`;
  const [selectedService, setSelectedService] = useState(
    "Video Editing & Reels"
  );
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    brandUrl: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSaving(true);
    setFormError("");
    try {
      const website = new FormData(e.currentTarget).get("website");
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          service: selectedService,
          website: typeof website === "string" ? website : "",
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Your inquiry could not be sent.");
      setSubmitted(true);
      setFormData({ name: "", phone: "", email: "", brandUrl: "", message: "" });
      window.setTimeout(() => setSubmitted(false), 4500);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Your inquiry could not be sent. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const whatsappDirectText = encodeURIComponent(
    `Hi Yash Digital!${
      formData.name ? ` My name is ${formData.name}.` : ""
    } I'm interested in ${selectedService}.${
      formData.message ? ` Details: ${formData.message}` : " Let's discuss my project."
    }`
  );
  const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${whatsappDirectText}`;

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      {/* =========================================================
          1. CINEMATIC DARK PAGE BANNER (Matches About & Services)
      ========================================================= */}
      <section
        aria-labelledby="contact-hero-heading"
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
            id="contact-hero-heading"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-white"
          >
            Contact <span className="text-[#EF2326]">Yash Digital</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3 text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Connect directly with{" "}
            <strong className="text-white font-semibold">Yash Tripathi</strong>{" "}
            and our core team for high-retention video editing, graphic design,
            custom Next.js software, and 100% Technical SEO.
          </motion.p>

          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-5 inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold"
          >
            <Link
              href="/"
              className="text-white/90 hover:text-white transition-colors"
            >
              Home
            </Link>
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF2326]" />
            <span className="text-[#FCA5A5]">Contact Us</span>
          </motion.nav>
        </div>
      </section>

      {/* =========================================================
          2. OVERLAPPING QUICK-CONNECT BAR (Zero Top Empty Space)
      ========================================================= */}
      <section
        aria-label="Direct Contact Quick Actions"
        className="relative z-20 -mt-9 px-4 sm:px-6 lg:px-10 pb-8"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Quick Call Card */}
          <a
            href={phoneHref(primaryPhone)}
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/50 p-5 shadow-[0_12px_32px_rgba(15,23,42,0.07)] flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-11 h-11 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#EF2326] group-hover:bg-[#EF2326] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <FiPhone className="text-lg" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Direct Phone
                </p>
                <p className="text-sm sm:text-base font-extrabold text-[#0F172A] truncate">
                  {primaryPhone}
                </p>
              </div>
            </div>
            <FiArrowUpRight className="text-slate-400 group-hover:text-[#EF2326] text-lg shrink-0 transition-colors" />
          </a>

          {/* Quick WhatsApp Card */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-400 p-5 shadow-[0_12px_32px_rgba(15,23,42,0.07)] flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 group-hover:bg-[#25D366] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <FiMessageCircle className="text-lg" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Instant Chat
                </p>
                <p className="text-sm sm:text-base font-extrabold text-[#0F172A] truncate">
                  WhatsApp Direct
                </p>
              </div>
            </div>
            <FiArrowUpRight className="text-slate-400 group-hover:text-emerald-600 text-lg shrink-0 transition-colors" />
          </a>

          {/* Quick Email Card */}
          <a
            href={`mailto:${primaryEmail}`}
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/50 p-5 shadow-[0_12px_32px_rgba(15,23,42,0.07)] flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 text-[#0F172A] group-hover:bg-[#0F172A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <FiMail className="text-lg" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Primary Email
                </p>
                <p className="text-sm font-extrabold text-[#0F172A] truncate">
                  {primaryEmail}
                </p>
              </div>
            </div>
            <FiArrowUpRight className="text-slate-400 group-hover:text-[#EF2326] text-lg shrink-0 transition-colors" />
          </a>
        </div>
      </section>

      {/* =========================================================
          3. MAIN 12-COLUMN CONTACT WORKSPACE (LEFT INFO + RIGHT FORM)
      ========================================================= */}
      <section className="py-4 sm:py-8 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN: FULL CONTACT DIRECTORY + PROCESS CARD */}
          <div className="lg:col-span-5 space-y-5">
            {/* Complete Agency Directory Card */}
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-[0_8px_28px_rgba(15,23,42,0.04)] space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[10px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF2326]" />
                  Direct Channels
                </span>
                <h2 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  Speak Directly With Our Founders
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  No middlemen or call centers. Reach{" "}
                  <strong className="text-[#0F172A] font-semibold">
                    Yash Tripathi
                  </strong>{" "}
                  or{" "}
                  <strong className="text-[#0F172A] font-semibold">
                    Vansh Tripathi
                  </strong>{" "}
                  directly for project scope and timelines.
                </p>
              </div>

              {/* Phone Numbers */}
              <div className="pt-5 border-t border-slate-100">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-3 flex items-center gap-2">
                  <FiPhone className="text-[#EF2326]" /> Phone &amp; WhatsApp
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  <a
                    href={phoneHref(primaryPhone)}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FEF2F2] border border-slate-200/80 hover:border-[#FECACA] transition-colors group"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#EF2326]">
                        Primary · Yash Tripathi
                      </p>
                      <p className="text-sm sm:text-base font-extrabold text-[#0F172A] mt-0.5">
                        {primaryPhone}
                      </p>
                    </div>
                    <FiArrowUpRight className="text-slate-400 group-hover:text-[#EF2326] transition-colors" />
                  </a>

                  <a
                    href={phoneHref(secondaryPhone)}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 transition-colors group"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Secondary Line
                      </p>
                      <p className="text-sm sm:text-base font-extrabold text-[#0F172A] mt-0.5">
                        {secondaryPhone}
                      </p>
                    </div>
                    <FiArrowUpRight className="text-slate-400 group-hover:text-[#0F172A] transition-colors" />
                  </a>
                </div>
              </div>

              {/* Email Addresses */}
              <div className="pt-5 border-t border-slate-100">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-3 flex items-center gap-2">
                  <FiMail className="text-[#EF2326]" /> Official Emails
                </h3>
                <div className="space-y-2">
                  {settings.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200/80 text-xs sm:text-sm font-semibold text-[#0F172A] transition-colors break-all"
                    >
                      <span>{email}</span>
                      <FiArrowUpRight className="shrink-0 ml-2 text-[#EF2326]" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Office Address & Hours */}
              <div className="pt-5 border-t border-slate-100">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-2.5 flex items-center gap-2">
                  <FiMapPin className="text-[#EF2326]" /> Studio Office
                </h3>
                <address className="not-italic text-sm font-semibold text-[#0F172A] leading-relaxed">
                  {settings.address}
                </address>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <FiClock className="text-[#EF2326]" />
                    Mon – Sat · 10:00 AM – 7:00 PM IST
                  </span>
                  <a
                    href={addressMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#EF2326] hover:text-[#0F172A] transition-colors"
                  >
                    <span>Get Directions</span>
                    <FiArrowUpRight />
                  </a>
                </div>
              </div>
            </div>

            {/* Deep Slate "What Happens Next" Expectation Card */}
            <div className="rounded-3xl bg-[#0F172A] text-white border border-slate-800 p-6 sm:p-7 shadow-[0_14px_38px_rgba(15,23,42,0.16)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FCA5A5]">
                Our Onboarding Process
              </p>
              <h3 className="mt-1.5 text-lg font-extrabold text-white">
                What Happens After You Reach Out?
              </h3>

              <div className="mt-5 space-y-4">
                {nextSteps.map((step) => (
                  <div key={step.num} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#EF2326] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {step.num}
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">
                        {step.title}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CLEAN EXECUTIVE PROJECT INQUIRY FORM (NO BUDGET) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-9 lg:p-10 shadow-[0_10px_36px_rgba(15,23,42,0.05)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EF2326]">
                    Start a Conversation
                  </span>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                    Tell Us About Your Project
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 text-xs font-semibold text-slate-700">
                  <FiZap className="text-[#EF2326]" /> Free Growth Audit
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[10000px] h-px w-px opacity-0"
                />
                {/* Interactive Service Pills (No Pricing / No Budget) */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500 mb-3">
                    Select Service Needed
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service) => {
                      const active = selectedService === service;
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedService(service)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? "bg-[#EF2326] text-white border-[#EF2326] shadow-[0_6px_16px_rgba(239,35,38,0.28)]"
                              : "bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-100"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-slate-700 mb-2"
                    >
                      Full Name <span className="text-[#EF2326]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rohan Sharma"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold text-slate-700 mb-2"
                    >
                      Phone / WhatsApp Number{" "}
                      <span className="text-[#EF2326]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                {/* Email & Brand URL Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-slate-700 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brand"
                      className="block text-xs font-bold text-slate-700 mb-2"
                    >
                      Website or Instagram Handle{" "}
                      <span className="font-normal text-slate-400">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="contact-brand"
                      name="brandUrl"
                      type="text"
                      value={formData.brandUrl}
                      onChange={handleChange}
                      placeholder="yourbrand.com or @handle"
                      className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-slate-700 mb-2"
                  >
                    Project Goals &amp; Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your goals, target audience, or reference style..."
                    className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] focus:bg-white transition-colors resize-none"
                  />
                </div>

                {/* Submit + Instant WhatsApp Action Row */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {formError && (
                    <p role="alert" className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:basis-full">
                      {formError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitted || saving}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-7 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-sm font-bold transition-all duration-200 shadow-[0_10px_25px_rgba(239,35,38,0.3)] disabled:opacity-80 cursor-pointer"
                  >
                    {saving ? (
                      <span>Sending your inquiry…</span>
                    ) : submitted ? (
                      <>
                        <FiCheck className="text-lg" />
                        <span>Inquiry Sent! Yash Will Reach Out Soon</span>
                      </>
                    ) : (
                      <>
                        <FiSend className="text-base" />
                        <span>Send Inquiry for {selectedService}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#0F172A] hover:bg-[#25D366] text-white text-sm font-bold transition-colors"
                  >
                    <FiMessageCircle className="text-base" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>

                {/* Bottom Trust Note */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <FiShield className="text-emerald-600" /> 100% Confidential
                    · NDA Available on Request
                  </span>
                  <span>Average reply time: Under 24 hours</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. STUDIO LOCATION MAP STRIP (COMPACT & CLEAN)
      ========================================================= */}
      <section
        aria-label="Yash Digital Agency Office Location Map"
        className="pt-4 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-[1440px] mx-auto rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_8px_28px_rgba(15,23,42,0.04)]">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#FEF2F2] text-[#EF2326] flex items-center justify-center shrink-0">
                <FiMapPin className="text-sm" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-[#0F172A]">
                  Yash Digital Studio Location
                </h2>
                <p className="text-xs text-slate-500">
                  {settings.address}
                </p>
              </div>
            </div>

            <a
              href={addressMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EF2326] hover:text-[#0F172A] transition-colors"
            >
              <span>Open in Google Maps</span>
              <FiArrowUpRight className="text-sm" />
            </a>
          </div>

          <div className="relative w-full h-64 sm:h-72 bg-slate-100">
            <iframe
              title={`Yash Digital Agency — ${settings.address}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}