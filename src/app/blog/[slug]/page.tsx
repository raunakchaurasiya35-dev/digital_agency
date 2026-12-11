import type { Metadata } from "next";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiCheck,
  FiPhone,
  FiTag,
  FiList,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import type { BlogPost } from "@/data/blogPosts";
import {
  getContentRecordBySlug,
  getContentRecords,
  isBlogPost,
} from "@/lib/content";
import { serializeJsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const record = await getContentRecordBySlug("blog", slug);
  const post = record && isBlogPost(record.data) ? record.data : null;

  if (!post) {
    return { title: "Article Not Found | Yash Digital Agency" };
  }

  return {
    title: `${post.title} | Yash Digital Blog`,
    description: post.excerpt,
    keywords: post.tags,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedISO,
      authors: [post.author],
      url: `/blog/${post.slug}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 675,
          alt: post.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  await connection();
  const record = await getContentRecordBySlug("blog", slug);
  const post = record && isBlogPost(record.data) ? record.data : null;

  if (!post) {
    notFound();
  }

  const blogPosts: BlogPost[] = (await getContentRecords("blog"))
    .map((entry) => entry.data)
    .filter(isBlogPost);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      `Hi Yash Digital! I just read "${post.title}" and would like to discuss my project.`
    );

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteUrl}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${siteUrl}/blog/${post.slug}`,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: `${siteUrl}${post.image}`,
        datePublished: post.publishedISO,
        dateModified: post.publishedISO,
        keywords: post.tags.join(", "),
        author: {
          "@type": "Person",
          name: post.author,
        },
        publisher: {
          "@type": "Organization",
          name: "Yash Digital Agency",
          url: siteUrl,
        },
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <article className="bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />

      {/* =========================================================
          1. DARK EDITORIAL ARTICLE HEADER
      ========================================================= */}
      <header className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#0B0607] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_80%_at_50%_40%,rgba(239,35,38,0.26)_0%,rgba(127,29,29,0.2)_42%,#0B0607_82%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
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
            strokeOpacity="0.45"
            d="M-40,180 C280,320 520,20 820,190 C1100,340 1280,80 1480,210"
          />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FCA5A5] hover:text-white transition-colors mb-5"
          >
            <FiArrowLeft />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#EF2326] text-white font-bold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiCalendar className="text-[#EF2326]" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiClock className="text-slate-400" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.15] text-white">
            {post.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#EF2326] text-white text-xs font-bold flex items-center justify-center shadow-md">
              {post.authorInitials}
            </span>
            <div>
              <p className="text-sm font-bold text-white">{post.author}</p>
              <p className="text-xs text-slate-400">{post.authorRole}</p>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================
          2. MAIN CONTENT + STICKY SIDEBAR
      ========================================================= */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Article Body */}
        <div className="lg:col-span-8 space-y-6">
          {/* Exact 16:9 Crisp Hero Visual */}
          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-slate-200 shadow-[0_14px_40px_rgba(15,23,42,0.1)] bg-[#0B1120]">
            <Image
              src={post.image}
              alt={post.alt}
              fill
              priority
              quality={95}
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover object-center"
            />
          </div>

          {/* Quick Jump Table of Contents */}
          <nav
            aria-label="Table of Contents"
            className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0F172A] flex items-center gap-2 mb-3">
              <FiList className="text-[#EF2326]" />
              <span>In This Guide</span>
            </p>
            <ul className="space-y-2">
              {post.sections.map((sec, idx) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#EF2326] transition-colors"
                  >
                    <span className="text-[11px] font-mono font-bold text-[#EF2326]">
                      0{idx + 1}.
                    </span>
                    <span>{sec.heading}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Structured Article Sections */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-9 lg:p-10 shadow-xs space-y-8">
            {post.sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 space-y-3.5"
              >
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base text-slate-600 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
                {sec.points && (
                  <ul className="mt-4 rounded-2xl bg-[#F8FAFC] border border-slate-100 p-5 space-y-3">
                    {sec.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#EF2326] text-white flex items-center justify-center shrink-0 mt-0.5">
                          <FiCheck className="text-[11px] stroke-[3]" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Tags Footer */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 mr-1">
                <FiTag /> Topics:
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Author Bio Card */}
          <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex items-start gap-4 shadow-xs">
            <span className="w-12 h-12 rounded-2xl bg-[#0F172A] text-white text-sm font-extrabold flex items-center justify-center shrink-0">
              {post.authorInitials}
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#EF2326]">
                Written By
              </p>
              <h3 className="text-base font-extrabold text-[#0F172A]">
                {post.author}{" "}
                <span className="text-xs font-semibold text-slate-500">
                  · {post.authorRole}
                </span>
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Helping founders and brands scale with high-retention 4K video
                editing, custom Next.js engineering, and 100% Technical SEO at
                Yash Digital Agency.
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Sidebar Conversion Box */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <div className="rounded-3xl bg-[#0F172A] text-white border border-slate-800 p-6 sm:p-7 shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EF2326] text-white text-[10px] font-extrabold uppercase tracking-[0.14em]">
              Free 15-Min Audit
            </span>
            <h2 className="mt-4 text-xl font-extrabold leading-snug">
              Need Help Executing This For Your Brand?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Talk directly with Yash Tripathi and get a tailored roadmap for
              your video editing, Next.js website, or 100% Technical SEO.
            </p>

            <div className="mt-6 space-y-2.5">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Book Strategy Call</span>
                <FiArrowUpRight className="text-base" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-white/10 hover:bg-[#25D366] border border-white/15 hover:border-[#25D366] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp Direct</span>
              </a>
              <a
                href="tel:+918874984672"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                <FiPhone className="text-[#EF2326]" />
                <span>+91 88749 84672</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/90 p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0F172A] mb-3">
              Explore Services
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-slate-600">
              <li>
                <Link
                  href="/services#video-editing"
                  className="hover:text-[#EF2326] transition-colors"
                >
                  → High-Retention Video Editing
                </Link>
              </li>
              <li>
                <Link
                  href="/services#graphic-designing"
                  className="hover:text-[#EF2326] transition-colors"
                >
                  → Graphic Design &amp; Branding
                </Link>
              </li>
              <li>
                <Link
                  href="/services#software-development"
                  className="hover:text-[#EF2326] transition-colors"
                >
                  → Custom Next.js &amp; MERN Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/services#digital-marketing"
                  className="hover:text-[#EF2326] transition-colors"
                >
                  → 100% Technical SEO &amp; Ads
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* =========================================================
          3. RELATED ARTICLES STRIP (WITH 16:9 THUMBNAILS)
      ========================================================= */}
      <section
        aria-label="Related Articles"
        className="py-12 px-4 sm:px-6 lg:px-10 bg-white border-t border-slate-200/80"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              More Growth Playbooks
            </h2>
            <Link
              href="/blog"
              className="text-xs sm:text-sm font-bold text-[#EF2326] hover:text-[#0F172A] transition-colors"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group rounded-2xl bg-[#F8FAFC] border border-slate-200/90 hover:border-[#EF2326]/45 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B1120]">
                    <Image
                      src={rel.image}
                      alt={rel.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 text-[10px] font-bold uppercase tracking-wider text-white">
                      {rel.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-base font-extrabold text-[#0F172A] group-hover:text-[#EF2326] transition-colors leading-snug">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500">
                      {rel.publishedAt} · {rel.readTime}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}