"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiTarget,
  FiZap,
  FiShield,
  FiTrendingUp,
  FiLayers,
  FiGlobe,
} from "react-icons/fi";

const authorityMetrics = [
  { value: "100+", label: "Projects Delivered Worldwide" },
  { value: "10M+", label: "Organic & Paid Views Driven" },
  { value: "99/100", label: "Core Web Vitals Benchmark" },
  { value: "96%", label: "Long-Term Client Retention" },
];

const corePillars = [
  {
    number: "01",
    title: "Retention-First Storytelling",
    description:
      "We don't just edit videos or design graphics to look pretty. Every hook, transition, sound cue, and visual frame is engineered to hold human attention and drive clicks.",
    icon: FiZap,
  },
  {
    number: "02",
    title: "100% SEO-Native Engineering",
    description:
      "Most agencies treat SEO as an afterthought. We bake semantic HTML, Server-Side Rendering, JSON-LD schema, and lightning-fast performance directly into the codebase.",
    icon: FiTarget,
  },
  {
    number: "03",
    title: "Unified Creative + Code Team",
    description:
      "No more managing four disconnected freelancers. Your video editors, graphic designers, full-stack developers, and marketers collaborate in one streamlined workflow.",
    icon: FiLayers,
  },
  {
    number: "04",
    title: "100% Ownership & Radical Clarity",
    description:
      "You own your code, GitHub repos, raw creative assets, and ad accounts from day one. We back every retainer with transparent weekly ROI reporting.",
    icon: FiShield,
  },
];

const processSteps = [
  {
    step: "01",
    phase: "WEEK 1",
    title: "Deep Audit & Growth Blueprint",
    description:
      "We analyze your market positioning, competitor funnels, content retention drop-offs, and technical SEO bottlenecks to build a clear, revenue-first roadmap.",
  },
  {
    step: "02",
    phase: "WEEK 2",
    title: "Design Systems & Creative Direction",
    description:
      "Our UI/UX designers and creative directors craft your visual identity, wireframes, hook scripts, and brand guidelines so every touchpoint looks undeniably expensive.",
  },
  {
    step: "03",
    phase: "WEEK 2–4",
    title: "Full-Stack Production & Engineering",
    description:
      "We ship clean Next.js & MongoDB applications alongside high-retention video edits, high-CTR ad creatives, and automated social publishing pipelines.",
  },
  {
    step: "04",
    phase: "ONGOING",
    title: "Launch, Optimize & Compound",
    description:
      "Post-launch, we track every search impression, watch-time second, and conversion event—continuously refining campaigns so your organic traffic and ROAS compound.",
  },
];

const stackItems = [
  "Next.js & React",
  "MongoDB & Node.js",
  "TypeScript & Tailwind CSS",
  "Technical & Programmatic SEO",
  "Premiere Pro & After Effects",
  "DaVinci Resolve",
  "Figma UI/UX Systems",
  "Meta & Google Ads",
];

export default function AboutClient() {
  return (
    <div className="bg-[#080304] text-white overflow-x-clip">
      {/* 1. EDITORIAL ABOUT HERO */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative pt-28 sm:pt-36 pb-20 px-5 sm:px-8 lg:px-12 overflow-hidden border-b border-white/10"
      >
        {/* Subtle Architectural Grid + Ambient Orange-Red Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_20%,#000_65%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,77,21,0.22)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left: Main Headline & Intro */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
                  About Yash Digital Agency
                </span>
              </div>

              <h1
                id="about-hero-heading"
                className="text-4xl sm:text-6xl lg:text-[4.25rem] font-normal tracking-tight leading-[1.04] text-white"
              >
                We Build Digital{" "}
                <span className="bg-gradient-to-r from-white via-orange-300 to-[#FF4D15] bg-clip-text text-transparent font-medium">
                  Growth Engines,
                </span>{" "}
                Not Just Pretty Websites.
              </h1>

              <p className="mt-6 text-sm sm:text-base lg:text-lg text-white/75 max-w-2xl leading-relaxed">
                Yash Digital is a modern, full-stack creative and engineering
                agency built for ambitious founders, creators, and growing
                businesses. We unite{" "}
                <strong className="text-white font-semibold">
                  high-retention video editing
                </strong>
                ,{" "}
                <strong className="text-white font-semibold">
                  luxury graphic design
                </strong>
                ,{" "}
                <strong className="text-white font-semibold">
                  Next.js software development
                </strong>
                , and{" "}
                <strong className="text-white font-semibold">
                  100% Technical SEO
                </strong>{" "}
                under one roof.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/get-quote"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_28px_rgba(255,77,21,0.4)] group"
                >
                  <span>Work With Us</span>
                  <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.04] hover:bg-white hover:text-black border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all duration-200"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </motion.div>

            {/* Right: Studio Visual Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative h-[320px] sm:h-[380px] w-full rounded-[2rem] overflow-hidden border border-white/15 bg-[#120708] shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
                <Image
                  src="/card.png"
                  alt="Yash Digital Agency creative studio and engineering team"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080304] via-black/35 to-transparent"
                />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
                      India · Global Delivery
                    </p>
                    <p className="mt-1 text-base sm:text-lg font-semibold text-white">
                      Creative Precision Meets Code.
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#FF4D15] text-white flex items-center justify-center shrink-0">
                    <FiGlobe className="text-lg" />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. AUTHORITY METRICS STRIP */}
      <section
        aria-label="Agency Impact Metrics"
        className="border-b border-white/10 bg-[#100708] py-14 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {authorityMetrics.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col"
            >
              <span className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {stat.value}
              </span>
              <span className="mt-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.15em] text-white/55">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. STICKY STORY & PHILOSOPHY SECTION (SCROLLABLE) */}
      <section
        aria-labelledby="our-story-heading"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Why We Exist
              </span>
            </div>

            <h2
              id="our-story-heading"
              className="text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08] text-white"
            >
              Built to Fix the{" "}
              <span className="text-white/50">Broken Agency Model.</span>
            </h2>

            <p className="mt-5 text-xs sm:text-sm text-white/65 leading-relaxed max-w-md">
              Most businesses hire one freelancer for video editing, another for
              a slow template website, and a separate agency for SEO—and nothing
              connects together. We built Yash Digital to solve that exact gap.
            </p>
          </div>

          {/* Right Detailed Scrollable Story Cards */}
          <div className="lg:col-span-7 space-y-6">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-7 sm:p-9"
            >
              <span className="text-xs font-mono text-[#FF4D15] tracking-widest uppercase">
                01 / The Problem We Saw
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-white">
                Great Brands Were Losing Revenue to Slow Sites &amp; Weak Content
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                We repeatedly saw ambitious founders spending lakhs on paid ads
                while sending traffic to bloated, 6-second websites with zero
                Technical SEO—or posting unedited videos that viewers scrolled
                past in two seconds. Without speed, retention, and search
                visibility working together, marketing budgets burn fast.
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-7 sm:p-9"
            >
              <span className="text-xs font-mono text-[#FF4D15] tracking-widest uppercase">
                02 / Our Solution
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-white">
                One Synchronized Ecosystem for Attention, Authority &amp; Conversion
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                At Yash Digital, our video editors and graphic designers capture
                attention across Instagram, YouTube, and paid ads. Our software
                engineers build blazing-fast Next.js &amp; MongoDB platforms
                that convert that traffic. And our Technical SEO specialists
                lock in long-term #1 Google rankings so your leads compound
                every single month.
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="rounded-[1.75rem] border border-[#FF4D15]/30 bg-gradient-to-br from-[#1a0a0c] to-[#0b0506] p-7 sm:p-9"
            >
              <span className="text-xs font-mono text-[#FF4D15] tracking-widest uppercase">
                03 / Our Mission
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-white">
                Making Enterprise-Grade Digital Execution Accessible
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                Whether you are an early-stage startup, a personal brand
                creator, or a multi-city enterprise, our mission is simple:
                deliver agency craftsmanship that looks like a ₹5 Lakh+ flagship
                experience and performs like a dedicated in-house growth team.
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-white/85">
                <li className="flex items-center gap-2">
                  <FiCheck className="text-[#FF4D15] shrink-0" /> Zero Generic Templates
                </li>
                <li className="flex items-center gap-2">
                  <FiCheck className="text-[#FF4D15] shrink-0" /> Mobile-First Luxury UI/UX
                </li>
                <li className="flex items-center gap-2">
                  <FiCheck className="text-[#FF4D15] shrink-0" /> 100% On-Page &amp; Tech SEO
                </li>
                <li className="flex items-center gap-2">
                  <FiCheck className="text-[#FF4D15] shrink-0" /> Measurable Revenue KPIs
                </li>
              </ul>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 4. CORE PILLARS (WHAT SETS US APART) */}
      <section
        aria-labelledby="pillars-heading"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Our Standards
              </span>
            </div>
            <h2
              id="pillars-heading"
              className="text-3xl sm:text-5xl font-normal tracking-tight leading-[1.06] text-white"
            >
              What Sets Yash Digital{" "}
              <span className="text-white/50">Apart.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {corePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group rounded-[1.75rem] border border-white/10 hover:border-[#FF4D15]/50 bg-gradient-to-b from-[#140a0b] to-[#0b0506] p-7 sm:p-9 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 group-hover:bg-[#FF4D15] group-hover:border-[#FF4D15] text-[#FF4D15] group-hover:text-white flex items-center justify-center transition-all duration-300">
                      <Icon className="text-xl" />
                    </span>
                    <span className="text-xs font-mono text-white/40">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 4-STEP EXECUTION PROCESS */}
      <section
        aria-labelledby="process-heading"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                  How We Operate
                </span>
              </div>
              <h2
                id="process-heading"
                className="text-3xl sm:text-5xl font-normal tracking-tight leading-[1.06] text-white"
              >
                A Proven 4-Step{" "}
                <span className="text-white/50">Growth Framework.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-white/65 max-w-sm lg:text-right leading-relaxed">
              Structured sprints, clear milestones, and zero guesswork from
              initial audit to compounding revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-[1.75rem] border border-white/10 bg-[#110708] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black font-mono text-white/20">
                      {item.step}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#FF4D15]/15 text-[#FF4D15] text-[10px] font-mono font-bold tracking-wider">
                      {item.phase}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECH & CREATIVE STACK + FINAL CTA */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          {/* Tech & Creative Tools Strip */}
          <div className="mb-16 text-center">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/50 mb-6">
              Our Modern Tech &amp; Creative Stack
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {stackItems.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white/85"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Closing Conversion Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-white/15 bg-gradient-to-r from-[#1a0a0c] via-[#120708] to-[#1a0a0c] p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF4D15] font-semibold">
                <FiTrendingUp /> Let&apos;s Scale Together
              </span>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal tracking-tight text-white leading-tight">
                Ready to Partner With a Team That Treats Your Growth Like Their Own?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF4D15] hover:bg-[#ff5e2b] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_8px_24px_rgba(255,77,21,0.35)] group"
              >
                <span>Start Your Project</span>
                <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white hover:text-black border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all duration-200"
              >
                <span>Book a Call</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}