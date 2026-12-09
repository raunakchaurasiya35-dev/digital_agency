"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus, FiArrowUpRight } from "react-icons/fi";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const leftSectionFaqs: FaqItem[] = [
  {
    id: "q1",
    question: "What services does Yash Digital Agency provide?",
    answer:
      "We are a full-service digital agency offering high-retention video editing, graphic designing & branding, custom Next.js & MERN software development, 100% On-Page & Technical SEO, and end-to-end social media management.",
  },
  {
    id: "q2",
    question: "How fast can you deliver video editing projects?",
    answer:
      "Short-form Instagram Reels and YouTube Shorts are delivered within 24 to 48 hours. Long-form YouTube videos, documentaries, and ad campaigns typically take 3 to 5 business days depending on motion graphics complexity.",
  },
  {
    id: "q3",
    question: "What tech stack do you use for websites and software?",
    answer:
      "We build modern, high-speed web applications using Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB—ensuring 95+ Core Web Vitals and enterprise-grade scalability.",
  },
  {
    id: "q4",
    question: "Do you provide 100% On-Page and Technical SEO with websites?",
    answer:
      "Yes. Every website we build includes semantic HTML hierarchy, dynamic metadata, Open Graph tags, JSON-LD structured schema, automated XML sitemaps, robots.txt, and fast image optimization right from day one.",
  },
  {
    id: "q5",
    question: "Can you manage our entire social media from scratch?",
    answer:
      "Absolutely. Our social media management covers niche research, viral hook scripting, video editing, carousel & thumbnail design, consistent multi-platform scheduling, and weekly growth analytics.",
  },
  {
    id: "q6",
    question: "Will our website and creatives be 100% mobile-friendly?",
    answer:
      "Yes, we follow a mobile-first UI/UX approach. Every website, landing page, and social creative is tested across mobile, tablet, and desktop viewports for crisp readability and fast loading.",
  },
];

const rightSectionFaqs: FaqItem[] = [
  {
    id: "q7",
    question: "How long does it take to see results from SEO & Digital Marketing?",
    answer:
      "Paid Meta and Google ad campaigns start generating qualified leads within the first 7 to 14 days. Organic SEO rankings and compounding search traffic typically show strong upward momentum within 60 to 90 days.",
  },
  {
    id: "q8",
    question: "How does your pricing work — fixed project or monthly retainer?",
    answer:
      "We offer both. Websites, software builds, and brand identities are priced as transparent fixed-scope projects, while video editing, SEO, and social media management are available as flexible monthly growth retainers.",
  },
  {
    id: "q9",
    question: "How many revisions are included in design and video edits?",
    answer:
      "We include up to 2 to 3 structured revision rounds per deliverable to ensure the final output matches your exact brand vision without slowing down your launch timeline.",
  },
  {
    id: "q10",
    question: "Do you work with clients outside India or internationally?",
    answer:
      "Yes, we work with startups, creators, and businesses across India, the US, UK, UAE, and globally with smooth async communication via WhatsApp, Slack, and scheduled Zoom calls.",
  },
  {
    id: "q11",
    question: "Do I get full ownership of the code, designs, and raw files?",
    answer:
      "100%. Once the project is completed, you own full rights to your GitHub repository, domain, database, brand assets, and final edited videos with zero vendor lock-in.",
  },
  {
    id: "q12",
    question: "How do we get started with Yash Digital Agency?",
    answer:
      "Simply click 'Start Your Project' or drop your email in our hero card. We will schedule a free 15-minute discovery call within 24 hours to audit your goals and share a custom roadmap.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("q1");

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Technical SEO: FAQPage Structured Data for Google Rich Results
  const allFaqs = [...leftSectionFaqs, ...rightSectionFaqs];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const renderFaqList = (items: FaqItem[]) => (
    <div className="space-y-3">
      {items.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
              isOpen
                ? "border-[#FF4D15]/50 bg-[#140a0b]"
                : "border-white/10 bg-[#0d0607] hover:border-white/25"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleFaq(faq.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 p-5 text-left"
            >
              <span className="text-sm sm:text-[15px] font-medium text-white leading-snug">
                {faq.question}
              </span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  isOpen
                    ? "bg-[#FF4D15] text-white"
                    : "bg-white/[0.05] border border-white/15 text-white/75"
                }`}
              >
                {isOpen ? (
                  <FiMinus className="text-xs" />
                ) : (
                  <FiPlus className="text-xs" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full bg-[#080304] text-white py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden border-t border-white/10"
    >
      {/* FAQPage JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF4D15]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D15] font-semibold">
                Frequently Asked Questions
              </span>
            </div>

            <h2
              id="faq-heading"
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight leading-[1.06] text-white"
            >
              Everything You Need to{" "}
              <span className="text-white/50">Know Before Starting.</span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.04] hover:bg-[#FF4D15] border border-white/15 hover:border-[#FF4D15] text-xs sm:text-sm font-semibold text-white transition-all duration-200 w-fit"
          >
            <span>Still have questions? Talk to us</span>
            <FiArrowUpRight className="text-base" />
          </Link>
        </motion.div>

        {/* 2-Section Split FAQ Layout (6 + 6 = 12 FAQs) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* FAQ Section 1 */}
          <div>
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
              <h3 className="text-sm sm:text-base font-semibold text-white">
                01. Services, Tech &amp; Delivery
              </h3>
              <span className="text-[11px] font-mono text-white/45">
                6 Questions
              </span>
            </div>
            {renderFaqList(leftSectionFaqs)}
          </div>

          {/* FAQ Section 2 */}
          <div>
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
              <h3 className="text-sm sm:text-base font-semibold text-white">
                02. Pricing, SEO Results &amp; Support
              </h3>
              <span className="text-[11px] font-mono text-white/45">
                6 Questions
              </span>
            </div>
            {renderFaqList(rightSectionFaqs)}
          </div>
        </div>
      </div>
    </section>
  );
}