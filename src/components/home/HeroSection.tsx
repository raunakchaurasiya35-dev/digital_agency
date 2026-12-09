"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";

export default function HeroSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section
      aria-label="Yash Digital Agency Hero"
      className="relative w-full overflow-hidden bg-[#0a0405] text-white lg:h-screen lg:min-h-[680px] lg:max-h-[940px] flex flex-col justify-between"
    >
      {/* =========================================================
          DESKTOP FULL-BLEED BACKGROUND (Exact Proportions, No Over-Zoom)
      ========================================================= */}
      <div className="hidden lg:block absolute inset-0 z-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_42%,#c84214_0%,#471316_48%,#0a0405_88%)]">
        <div className="relative w-full h-full max-w-[1440px] mx-auto [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)]">
          <Image
            src="/banner.png"
            alt="Yash Digital Agency — Building Bold Digital Experiences"
            fill
            priority
            loading="eager"
            quality={100}
            sizes="100vw"
            className="object-contain object-center select-none pointer-events-none"
          />
        </div>

        {/* Top & Bottom Scrims for 100% Crisp Text Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#080304] via-[#080304]/75 to-transparent pointer-events-none"
        />
      </div>

      {/* =========================================================
          MOBILE HERO VISUAL BANNER (Zero Text Overlap on Mobile)
      ========================================================= */}
      <div className="lg:hidden relative w-full h-[50vh] min-h-[340px] max-h-[440px] bg-[#0a0405] overflow-hidden">
        <Image
          src="/banner.png"
          alt="Yash Digital Agency — Building Bold Digital Experiences"
          fill
          priority
          loading="eager"
          quality={100}
          sizes="100vw"
          className="object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0405] via-[#0a0405]/80 to-transparent"
        />

        {/* Mobile Floating Social Proof Badge */}
        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full">
            <div className="flex -space-x-2">
              <span className="w-6 h-6 rounded-full bg-neutral-900 border border-white/30 flex items-center justify-center text-[9px] font-bold">
                RK
              </span>
              <span className="w-6 h-6 rounded-full bg-neutral-800 border border-white/30 flex items-center justify-center text-[9px] font-bold">
                AM
              </span>
              <span className="w-6 h-6 rounded-full bg-neutral-700 border border-white/30 flex items-center justify-center text-[9px] font-bold">
                ST
              </span>
            </div>
            <span className="text-[11px] text-white/90">
              <strong className="text-white">100+</strong> Projects Delivered
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/80 bg-black/60 px-2.5 py-1 rounded-full border border-white/10">
            1/10
          </span>
        </div>
      </div>

      {/* =========================================================
          FOREGROUND EDITORIAL UI LAYER
      ========================================================= */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full flex-1 flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-4 pb-10 lg:pt-[76px] lg:pb-7">
        {/* DESKTOP TOP ROW: Avatars + 100+ Projects & 1/10 / DESIGNED FOR IMPACT */}
        <div className="hidden lg:flex flex-col gap-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-start gap-1.5"
          >
            <div className="flex -space-x-2">
              <span className="w-7 h-7 rounded-full bg-neutral-900 border border-white/35 flex items-center justify-center text-[10px] font-bold shadow-md">
                RK
              </span>
              <span className="w-7 h-7 rounded-full bg-neutral-800 border border-white/35 flex items-center justify-center text-[10px] font-bold shadow-md">
                AM
              </span>
              <span className="w-7 h-7 rounded-full bg-neutral-700 border border-white/35 flex items-center justify-center text-[10px] font-bold shadow-md">
                ST
              </span>
            </div>
            <p className="text-xs text-white/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              <strong className="font-bold text-white">100+</strong> Projects Delivered Worldwide
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center justify-between text-[11px] font-medium tracking-[0.16em] uppercase text-white/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
          >
            <span>1/10</span>
            <span>DESIGNED FOR IMPACT</span>
          </motion.div>
        </div>

        {/* BOTTOM ROW (Desktop: Left & Right | Mobile: Clean Vertical Stack) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end mt-auto">
          {/* Bottom Left: Headline, Subtext & Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <span className="lg:hidden text-[10px] font-semibold tracking-[0.18em] uppercase text-[#FF4D15] mb-2">
              DESIGNED FOR IMPACT
            </span>

            <h1 className="text-[2.35rem] sm:text-5xl lg:text-[2.85rem] xl:text-[3.35rem] font-normal leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
              Building <br />
              Bold Digital <br />
              Experiences
              <span className="sr-only">
                {" "}
                — Yash Digital Marketing, Video Editing &amp; Software Development Agency
              </span>
            </h1>

            <p className="mt-3.5 text-xs sm:text-sm text-white/85 max-w-[320px] leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              A creative studio crafting digital products, brand systems, and
              experiences that drive real growth.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="/get-quote"
                className="flex-1 sm:flex-none text-center px-6 sm:px-7 py-3 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_24px_rgba(255,77,21,0.4)]"
              >
                Start Your Project
              </Link>
              <Link
                href="/contact"
                className="flex-1 sm:flex-none text-center px-6 sm:px-7 py-3 rounded-full bg-[#242424]/95 hover:bg-[#333333] border border-white/15 text-white text-xs sm:text-sm font-semibold backdrop-blur-md transition-all duration-200"
              >
                Book a Call
              </Link>
            </div>
          </motion.div>

          {/* Bottom Right: Positioning Text + Start Your Project Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-6 flex flex-col items-start lg:items-end gap-4"
          >
            <p className="text-xs sm:text-[13px] text-white/90 max-w-[275px] leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              We turn ambitious ideas into powerful digital products — designed
              to perform, built to impress.
            </p>

            {/* Start Your Project Card (card.png background) */}
            <div className="relative w-full lg:max-w-[330px] rounded-[1.4rem] overflow-hidden border border-white/15 bg-black p-4 sm:p-5 shadow-[0_18px_45px_rgba(0,0,0,0.85)]">
              <Image
                src="/card.png"
                alt="Start your digital project with Yash Agency"
                fill
                priority
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 330px"
                className="object-cover object-right opacity-95 pointer-events-none select-none"
              />
              {/* Strong Left Scrim so Text & Email Field Pop */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-transparent pointer-events-none"
              />

              <div className="relative z-10 flex flex-col justify-between min-h-[148px]">
                <div>
                  <h2 className="text-base sm:text-lg font-medium text-white tracking-tight">
                    Start Your Project
                  </h2>
                  <p className="mt-1 text-[11px] text-white/80 max-w-[175px] leading-relaxed">
                    Drop your email and we&apos;ll get in touch within 24 hours.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="mt-4 flex items-center bg-black/75 backdrop-blur-md border border-white/20 rounded-full p-1 pl-4 focus-within:border-[#FF4D15] transition-colors"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    disabled={submitted}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={submitted ? "We'll be in touch!" : "Your email"}
                    className="w-full bg-transparent text-xs text-white placeholder-white/65 focus:outline-none pr-2"
                  />
                  <button
                    type="submit"
                    aria-label="Submit email"
                    disabled={submitted}
                    className="w-8 h-8 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    {submitted ? (
                      <FiCheck className="text-sm" />
                    ) : (
                      <FiArrowRight className="text-sm" />
                    )}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}