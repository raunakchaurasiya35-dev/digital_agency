"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiMessageCircle,
  FiShield,
  FiZap,
  FiClock,
  FiPhone,
} from "react-icons/fi";

const serviceOptions = [
  "Video Editing",
  "Graphic Design",
  "Software / Web",
  "SEO & Marketing",
  "Full Growth Package",
];

const guarantees = [
  { icon: FiZap, text: "Free 15-Min Growth Audit" },
  { icon: FiClock, text: "Custom Roadmap in 24 Hours" },
  { icon: FiShield, text: "100% Code & Asset Ownership" },
];

export default function CtaSection() {
  const [selectedService, setSelectedService] = useState("Full Growth Package");
  const [contactInput, setContactInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setContactInput("");
      setSubmitted(false);
    }, 3500);
  };

  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      `Hi Yash Digital! I want a free growth audit for ${selectedService}.`
    );

  return (
    <section
      id="start-project"
      aria-labelledby="cta-heading"
      className="relative w-full bg-[#F8FAFC] py-12 sm:py-16 px-4 sm:px-6 lg:px-10 overflow-hidden border-t border-slate-200/80"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-[2rem] bg-[#0F172A] text-white overflow-hidden shadow-[0_24px_65px_rgba(15,23,42,0.22)] border border-slate-800"
        >
          {/* Subtle Architectural Grid + Red & Sky-Blue Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_55%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-20 h-[380px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(239,35,38,0.28)_0%,transparent_70%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 h-[380px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2)_0%,transparent_70%)] blur-3xl"
          />

          {/* Main 12-Column Layout */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10 lg:p-12 items-center">
            {/* LEFT COLUMN: Executive Copy, Guarantees & Direct Actions */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF2326] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF2326]" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/95">
                  Limited Monthly Retainer Slots Open
                </span>
              </div>

              <h2
                id="cta-heading"
                className="text-3xl sm:text-4xl lg:text-[3.15rem] font-extrabold tracking-tight leading-[1.08] text-white"
              >
                Ready to Turn Your Brand Into a{" "}
                <span className="text-[#EF2326]">Growth Machine?</span>
              </h2>

              <p className="mt-4 text-xs sm:text-sm lg:text-base text-slate-300 max-w-xl leading-relaxed">
                Stop juggling disconnected freelancers. Partner with{" "}
                <strong className="text-white font-semibold">
                  Yash Digital Agency
                </strong>{" "}
                for high-retention video editing, luxury graphic design, custom
                Next.js software, and 100% Technical SEO—all built for
                predictable revenue.
              </p>

              {/* 3 Trust Guarantees */}
              <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {guarantees.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.text}
                      className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-slate-200"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#EF2326]/20 border border-[#EF2326]/40 text-[#EF2326] flex items-center justify-center shrink-0">
                        <Icon className="text-xs" />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  );
                })}
              </ul>

              {/* Direct Action Buttons */}
              <div className="mt-7 pt-6 border-t border-white/10 w-full flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_10px_25px_rgba(239,35,38,0.38)] group"
                >
                  <span>Book Free Strategy Call</span>
                  <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-[#25D366] border border-white/15 hover:border-[#25D366] text-white text-xs sm:text-sm font-semibold transition-all duration-200"
                >
                  <FiMessageCircle className="text-base" />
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

            {/* RIGHT COLUMN: Crisp White High-Contrast Interactive Card */}
            <div className="lg:col-span-5 w-full">
              <div className="rounded-2xl bg-white text-[#0F172A] p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)] border border-slate-100">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-extrabold tracking-tight text-[#0F172A]">
                    Fast-Track Your Project
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[10px] font-bold uppercase tracking-wider text-[#EF2326]">
                    Free Audit
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  Select your priority service and drop your email or WhatsApp
                  number—our team will send a tailored growth roadmap within 24
                  hours.
                </p>

                {/* Interactive Service Pills */}
                <div className="mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-2.5">
                    I&apos;m Interested In:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((option) => {
                      const isSelected = selectedService === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedService(option)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? "bg-[#EF2326] text-white border-[#EF2326] shadow-[0_6px_16px_rgba(239,35,38,0.28)]"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-100"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Lead Capture Form */}
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="cta-contact-input" className="sr-only">
                      Work Email or WhatsApp Number
                    </label>
                    <input
                      id="cta-contact-input"
                      type="text"
                      required
                      value={contactInput}
                      disabled={submitted}
                      onChange={(e) => setContactInput(e.target.value)}
                      placeholder={
                        submitted
                          ? "Request received! We'll contact you soon."
                          : "Enter your Email or WhatsApp number"
                      }
                      className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-xs sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] focus:bg-white transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitted}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#0F172A] hover:bg-[#EF2326] text-white text-xs sm:text-sm font-bold transition-all duration-200 shadow-md disabled:opacity-80 cursor-pointer"
                  >
                    {submitted ? (
                      <>
                        <FiCheck className="text-base" />
                        <span>Audit Requested for {selectedService}</span>
                      </>
                    ) : (
                      <>
                        <span>Request Free {selectedService} Audit</span>
                        <FiArrowUpRight className="text-base" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-3.5 text-[11px] text-slate-500 text-center">
                  100% confidential. No spam—direct response from Yash Digital.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}