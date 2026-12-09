"use client";

import { useState } from "react";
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
} from "react-icons/fi";

const serviceOptions = [
  "Video Editing & Reels",
  "Graphic Designing",
  "Software / Web Dev",
  "Digital Marketing & SEO",
  "Social Media Management",
  "Full Growth Package",
];

export default function ContactClient() {
  const [selectedService, setSelectedService] = useState("Full Growth Package");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", email: "", message: "" });
    }, 4500);
  };

  const whatsappText = encodeURIComponent(
    `Hi Yash Digital! I'm interested in ${selectedService}. Let's discuss my project.`
  );

  return (
    <div className="bg-[#080304] text-white overflow-x-clip">
      {/* 1. COMPACT EDITORIAL CONTACT HERO (No Extra Top Empty Space) */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative pt-20 sm:pt-24 pb-8 px-5 sm:px-8 lg:px-12 overflow-hidden border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_20%,#000_65%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[320px] w-[700px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,77,21,0.2)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D15] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4D15]" />
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/90">
                  Direct Response Within 24 Hours
                </span>
              </div>

              <h1
                id="contact-hero-heading"
                className="text-3xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-tight leading-[1.06] text-white"
              >
                Let&apos;s Build Something{" "}
                <span className="bg-gradient-to-r from-white via-orange-300 to-[#FF4D15] bg-clip-text text-transparent font-medium">
                  Unforgettable.
                </span>
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-white/75 max-w-md leading-relaxed lg:text-right">
              Connect directly with{" "}
              <strong className="text-white font-semibold">Yash Tripathi</strong>{" "}
              and the Yash Digital team for video editing, graphic designing,
              Next.js software development, or 100% Technical SEO.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. MAIN CONTACT GRID: LEFT DIRECT DETAILS + RIGHT INTERACTIVE FORM */}
      <section className="py-10 sm:py-14 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: DIRECT CONTACT CARDS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Phone & WhatsApp Card */}
            <div className="rounded-[1.75rem] border border-white/10 hover:border-[#FF4D15]/45 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-6 sm:p-7 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-2xl bg-[#FF4D15]/15 border border-[#FF4D15]/30 text-[#FF4D15] flex items-center justify-center">
                  <FiPhone className="text-lg" />
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45">
                  Call / WhatsApp
                </span>
              </div>

              <h2 className="text-lg font-semibold text-white">
                Direct Phone Lines
              </h2>
              <p className="mt-1 text-xs text-white/60">
                Speak directly with Yash Tripathi for quick project discussions.
              </p>

              <div className="mt-4 space-y-2.5">
                <a
                  href="tel:+918874984672"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] hover:bg-[#FF4D15]/15 border border-white/10 hover:border-[#FF4D15]/50 transition-all group"
                >
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#FF4D15]">
                      Primary Line
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      +91 88749 84672
                    </p>
                  </div>
                  <FiArrowUpRight className="text-white/50 group-hover:text-[#FF4D15] transition-colors" />
                </a>

                <a
                  href="tel:+916394144248"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] hover:bg-[#FF4D15]/15 border border-white/10 hover:border-[#FF4D15]/50 transition-all group"
                >
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                      Secondary Line
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      +91 63941 44248
                    </p>
                  </div>
                  <FiArrowUpRight className="text-white/50 group-hover:text-[#FF4D15] transition-colors" />
                </a>
              </div>

              <a
                href={`https://wa.me/918874984672?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/[0.06] hover:bg-[#25D366] text-white text-xs sm:text-sm font-semibold border border-white/10 hover:border-[#25D366] transition-all"
              >
                <FiMessageCircle className="text-base" />
                <span>Chat on WhatsApp Instantly</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="rounded-[1.75rem] border border-white/10 hover:border-[#FF4D15]/45 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-6 sm:p-7 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-2xl bg-[#FF4D15]/15 border border-[#FF4D15]/30 text-[#FF4D15] flex items-center justify-center">
                  <FiMail className="text-lg" />
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45">
                  Email Inquiries
                </span>
              </div>

              <h2 className="text-lg font-semibold text-white">
                Send Us a Brief
              </h2>
              <div className="mt-4 space-y-2.5">
                <a
                  href="mailto:yashtripathi638@gmail.com"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 text-xs sm:text-sm text-white/90 hover:text-white transition-colors break-all"
                >
                  <span>yashtripathi638@gmail.com</span>
                  <FiArrowUpRight className="shrink-0 ml-2 text-[#FF4D15]" />
                </a>
                <a
                  href="mailto:vanshtripathi014@gmail.com"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 text-xs sm:text-sm text-white/90 hover:text-white transition-colors break-all"
                >
                  <span>vanshtripathi014@gmail.com</span>
                  <FiArrowUpRight className="shrink-0 ml-2 text-[#FF4D15]" />
                </a>
              </div>
            </div>

            {/* Office Address & Hours Card */}
            <div className="rounded-[1.75rem] border border-white/10 hover:border-[#FF4D15]/45 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-6 sm:p-7 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-2xl bg-[#FF4D15]/15 border border-[#FF4D15]/30 text-[#FF4D15] flex items-center justify-center">
                  <FiMapPin className="text-lg" />
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45">
                  Studio Location
                </span>
              </div>

              <h2 className="text-lg font-semibold text-white">
                Visit Our Office
              </h2>
              <address className="not-italic mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                Hari Om Apartment, Ranipur,
                <br />
                Railway Colony
              </address>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-white/60">
                  <FiClock className="text-[#FF4D15]" />
                  Mon – Sat · 10:00 AM – 7:00 PM IST
                </span>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Hari+Om+Apartment+Ranipur+Railway+Colony"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF4D15] hover:text-white transition-colors shrink-0"
                >
                  <span>Directions</span>
                  <FiArrowUpRight />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: INTERACTIVE PROJECT INQUIRY FORM (No Budget Section) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#160b0c] to-[#0c0506] p-6 sm:p-9 shadow-[0_20px_70px_rgba(0,0,0,0.65)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
                    Project Inquiry
                  </span>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
                    Tell Us About Your Project
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-white/70">
                  Free Audit Included
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Service Pills */}
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-white/55 mb-3">
                    Select Service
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
                          className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                            active
                              ? "bg-[#FF4D15] text-white border-[#FF4D15] shadow-[0_4px_16px_rgba(255,77,21,0.35)]"
                              : "bg-white/[0.03] text-white/75 border-white/15 hover:border-white/35 hover:text-white"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-white/75 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rohan Sharma"
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FF4D15] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-white/75 mb-2"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FF4D15] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-white/75 mb-2"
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
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FF4D15] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-white/75 mb-2"
                  >
                    Project Details &amp; Goals
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your website URL, reference style, or timeline..."
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FF4D15] transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-sm font-semibold transition-all duration-200 shadow-[0_10px_30px_rgba(255,77,21,0.4)] disabled:opacity-80"
                >
                  {submitted ? (
                    <>
                      <FiCheck className="text-lg" />
                      <span>Inquiry Sent! Yash Will Contact You Soon</span>
                    </>
                  ) : (
                    <>
                      <FiSend className="text-base" />
                      <span>Send Inquiry for {selectedService}</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-white/45 text-center">
                  100% confidential. No spam—just a clear growth roadmap within
                  24 hours.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}