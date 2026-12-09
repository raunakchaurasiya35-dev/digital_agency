"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiCalendar,
  FiShield,
  FiZap,
  FiClock,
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
  { icon: FiClock, text: "Custom Proposal in 24 Hours" },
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

  return (
    <section
      id="start-project"
      aria-labelledby="cta-heading"
      className="relative w-full bg-[#080304] text-white py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden border-t border-white/10"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[2rem] sm:rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-[#180a0c] via-[#0e0506] to-[#080304] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        >
          {/* Subtle Architectural Grid + Fiery Orange-Red Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(255,77,21,0.28)_0%,rgba(220,38,38,0.08)_45%,transparent_72%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,77,21,0.14)_0%,transparent_70%)] blur-3xl"
          />

          {/* Main 12-Column Content */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 p-6 sm:p-10 lg:p-14 items-center">
            {/* LEFT COLUMN: Editorial Copy & Trust Guarantees */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Live Availability Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D15] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4D15]" />
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/90">
                  Only 2 Client Slots Left This Month
                </span>
              </div>

              <h2
                id="cta-heading"
                className="text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight leading-[1.06] text-white"
              >
                Ready to Turn Your Brand Into a{" "}
                <span className="bg-gradient-to-r from-white via-orange-300 to-[#FF4D15] bg-clip-text text-transparent font-medium">
                  Growth Machine?
                </span>
              </h2>

              <p className="mt-5 text-xs sm:text-sm lg:text-base text-white/75 max-w-xl leading-relaxed">
                Stop juggling multiple freelancers. Partner with{" "}
                <strong className="text-white font-semibold">Yash Digital</strong>{" "}
                for high-retention video editing, luxury graphic design, custom
                Next.js software, and 100% Technical SEO—all engineered to drive
                predictable revenue.
              </p>

              {/* Trust Micro-Guarantees */}
              <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                {guarantees.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.text}
                      className="flex items-center gap-2 text-xs sm:text-[13px] text-white/85"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#FF4D15]/15 text-[#FF4D15] flex items-center justify-center shrink-0">
                        <Icon className="text-xs" />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  );
                })}
              </ul>

              {/* Secondary Direct Action Links */}
              <div className="mt-8 pt-6 border-t border-white/10 w-full flex flex-wrap items-center gap-4">
                <Link
                  href="/get-quote"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_28px_rgba(255,77,21,0.4)] group"
                >
                  <span>Get a Detailed Quote</span>
                  <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white hover:text-black border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all duration-200"
                >
                  <FiCalendar className="text-sm" />
                  <span>Book a 15-Min Call</span>
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive Quick-Brief Card */}
            <div className="lg:col-span-5 w-full">
              <div className="rounded-[1.75rem] border border-white/15 bg-black/70 backdrop-blur-xl p-6 sm:p-7 shadow-[0_16px_50px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    Fast-Track Your Project
                  </h3>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#FF4D15]">
                    Free Audit
                  </span>
                </div>

                <p className="text-xs text-white/65 leading-relaxed mb-5">
                  Select what you need and drop your email or WhatsApp number.
                  Our strategist will reach out with a custom roadmap.
                </p>

                {/* Interactive Service Selector Pills */}
                <div className="mb-5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/50 mb-2.5">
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
                          className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium border transition-all duration-200 ${
                            isSelected
                              ? "bg-[#FF4D15] text-white border-[#FF4D15] shadow-[0_4px_16px_rgba(255,77,21,0.35)]"
                              : "bg-white/[0.03] text-white/75 border-white/15 hover:border-white/35 hover:text-white"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Lead Form */}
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
                      className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-white/45 focus:outline-none focus:border-[#FF4D15] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitted}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-white hover:bg-[#FF4D15] text-black hover:text-white text-xs sm:text-sm font-bold transition-all duration-200 disabled:opacity-80"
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

                <p className="mt-4 text-[11px] text-white/45 text-center">
                  No spam. 100% confidential NDA available on request.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}