"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiSearch,
  FiClock,
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiBookOpen,
  FiPhone,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import type { BlogCategory, BlogPost } from "@/data/blogPosts";

type FilterCategory = "All" | BlogCategory;

const filterCategories: FilterCategory[] = [
  "All",
  "Video Editing",
  "SEO & AEO",
  "Web & Software",
  "Graphic Design",
  "Social Media",
];

export default function BlogClient({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = posts.find((p) => p.featured) || posts[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.tags.some((t) => t.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesSearch;
  });

  const showFeaturedBanner =
    Boolean(featuredPost) && activeCategory === "All" && normalizedQuery === "";

  const gridPosts = showFeaturedBanner
    ? filteredPosts.filter((p) => p.slug !== featuredPost?.slug)
    : filteredPosts;

  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      "Hi Yash Digital! I read your blog and want a free growth audit for my brand."
    );

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      {/* =========================================================
          1. CINEMATIC DARK PAGE BANNER (Matches About / Services / Contact)
      ========================================================= */}
      <section
        aria-labelledby="blog-hero-heading"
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
            id="blog-hero-heading"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-white"
          >
            Insights &amp; Growth{" "}
            <span className="text-[#EF2326]">Playbooks</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3 text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Actionable guides on 4K Reels retention, 100% Technical SEO, custom
            Next.js performance, high-CTR design, and paid ad scaling from the
            Yash Digital team.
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
            <span className="text-[#FCA5A5]">Blog</span>
          </motion.nav>
        </div>
      </section>

      {/* =========================================================
          2. OVERLAPPING FILTER & SEARCH BAR (Zero Top Empty Space)
      ========================================================= */}
      <section
        aria-label="Filter and search articles"
        className="relative z-20 -mt-9 px-4 sm:px-6 lg:px-10 pb-8"
      >
        <div className="max-w-[1440px] mx-auto rounded-2xl bg-white border border-slate-200/90 p-3.5 sm:p-4 shadow-[0_14px_38px_rgba(15,23,42,0.08)] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label="Filter blog posts by topic"
            className="flex flex-wrap items-center gap-1.5"
          >
            {filterCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#EF2326] text-white shadow-[0_6px_16px_rgba(239,35,38,0.28)]"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-[#0F172A]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Live Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, SEO, Reels..."
              aria-label="Search blog articles"
              className="w-full rounded-full bg-[#F8FAFC] border border-slate-200 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#EF2326] focus:bg-white transition-colors"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          3. FEATURED ARTICLE SPOTLIGHT
      ========================================================= */}
      {showFeaturedBanner && featuredPost && (
        <section
          aria-label="Featured Article"
          className="px-4 sm:px-6 lg:px-10 pb-8"
        >
          <div className="max-w-[1440px] mx-auto">
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="group rounded-3xl bg-white border border-slate-200/90 hover:border-[#EF2326]/45 overflow-hidden shadow-[0_10px_36px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Image */}
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-slate-950 overflow-hidden">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EF2326] text-white text-[10px] font-extrabold uppercase tracking-[0.14em] shadow-md">
                  <FiBookOpen className="text-xs" />
                  Featured Playbook
                </span>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#EF2326] text-[11px] font-bold">
                      {featuredPost.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiCalendar className="text-[#EF2326]" />
                      {featuredPost.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiClock className="text-slate-400" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#EF2326] transition-colors leading-tight">
                    <Link href={`/blog/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featuredPost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-full bg-[#0F172A] text-white text-xs font-bold flex items-center justify-center">
                      {featuredPost.authorInitials}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">
                        {featuredPost.author}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {featuredPost.authorRole}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#EF2326] text-white text-xs font-bold transition-colors group/btn"
                  >
                    <span>Read Full Guide</span>
                    <FiArrowRight className="text-sm group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          </div>
        </section>
      )}

      {/* =========================================================
          4. ALL ARTICLES GRID (3-COLUMN CRISP CARDS)
      ========================================================= */}
      <section
        aria-label="Latest Blog Articles"
        className="py-4 sm:py-6 px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-[1440px] mx-auto">
          {gridPosts.length === 0 ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center">
              <p className="text-lg font-extrabold text-[#0F172A]">
                No matching articles found
              </p>
              <p className="mt-1.5 text-sm text-slate-500">
                Try clearing your search or selecting another topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#EF2326] text-white text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridPosts.map((post, idx) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#EF2326]/45 overflow-hidden flex flex-col justify-between shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950"
                    >
                      <Image
                        src={post.image}
                        alt={post.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        {post.category}
                      </span>
                    </Link>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-400 mb-2.5">
                        <span className="inline-flex items-center gap-1">
                          <FiCalendar className="text-[#EF2326]" />
                          {post.publishedAt}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <FiClock />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#EF2326] transition-colors leading-snug">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-[#0F172A] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                        {post.authorInitials}
                      </span>
                      <span className="text-xs font-bold text-slate-700 truncate">
                        {post.author}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#EF2326] group-hover:text-[#0F172A] transition-colors shrink-0"
                    >
                      <span>Read</span>
                      <FiArrowUpRight className="text-sm" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          5. EXECUTIVE CLOSING CTA BANNER
      ========================================================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto relative rounded-[2rem] bg-[#0F172A] text-white p-7 sm:p-11 lg:p-12 overflow-hidden shadow-[0_20px_55px_rgba(15,23,42,0.2)] border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#EF2326]/25 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FCA5A5]">
              Want Us to Execute This For You?
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Turn These Strategies Into Real Revenue With Yash Digital.
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-300">
              Get a free 15-minute growth audit covering your Reels retention,
              Next.js speed, and 100% Technical SEO roadmap.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_8px_24px_rgba(239,35,38,0.38)] group"
            >
              <span>Claim Free Audit</span>
              <FiArrowUpRight className="text-base group-hover:rotate-45 transition-transform" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-[#25D366] border border-white/15 hover:border-[#25D366] text-white text-xs sm:text-sm font-semibold transition-all"
            >
              <FaWhatsapp className="text-base" />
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
      </section>
    </div>
  );
}