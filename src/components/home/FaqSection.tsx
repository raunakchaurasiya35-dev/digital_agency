"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus, FiArrowUpRight, FiMessageCircle } from "react-icons/fi";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export default function FaqSection({
  faqRecords,
}: {
  faqRecords: FaqItem[];
}) {
  const [openId, setOpenId] = useState<string | null>("q1");
  const leftSectionFaqs = faqRecords.slice(0, 6);
  const rightSectionFaqs = faqRecords.slice(6, 12);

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

  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      "Hi Yash Digital! I have a question about your services."
    );

  const renderFaqList = (items: FaqItem[]) => (
    <div className="space-y-3">
      {items.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-[#EF2326]/55 bg-white shadow-[0_12px_30px_rgba(239,35,38,0.08)]"
                : "border-slate-200/90 bg-[#F8FAFC] hover:bg-white hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleFaq(faq.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
            >
              <span
                className={`text-sm sm:text-[15px] font-bold leading-snug transition-colors ${
                  isOpen ? "text-[#EF2326]" : "text-[#0F172A]"
                }`}
              >
                {faq.question}
              </span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  isOpen
                    ? "bg-[#EF2326] text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700"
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
                  transition={{ duration: 0.24, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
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
      className="relative w-full bg-white text-[#0F172A] py-12 sm:py-16 px-4 sm:px-6 lg:px-10 overflow-hidden border-t border-slate-200/80"
    >
      {/* FAQPage JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Compact Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                Frequently Asked Questions
              </span>
            </div>

            <h2
              id="faq-heading"
              className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] text-[#0F172A]"
            >
              Everything You Need to{" "}
              <span className="text-[#EF2326]">Know Before Starting.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-50 hover:bg-[#25D366] text-emerald-700 hover:text-white border border-emerald-200 hover:border-[#25D366] text-xs sm:text-sm font-semibold transition-all duration-200"
            >
              <FiMessageCircle className="text-base" />
              <span>Ask on WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#EF2326] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-xs group"
            >
              <span>Talk to Our Team</span>
              <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* 2-Column Split FAQ Grid (6 + 6 = 12 FAQs) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* FAQ Column 1 */}
          <div>
            <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-slate-200">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                <span className="text-[#EF2326] font-mono mr-1.5">01.</span>
                Services, Tech &amp; Delivery
              </h3>
              <span className="text-[11px] font-mono font-semibold text-slate-400">
                6 Questions
              </span>
            </div>
            {renderFaqList(leftSectionFaqs)}
          </div>

          {/* FAQ Column 2 */}
          <div>
            <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-slate-200">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                <span className="text-[#EF2326] font-mono mr-1.5">02.</span>
                Engagement, SEO Results &amp; Support
              </h3>
              <span className="text-[11px] font-mono font-semibold text-slate-400">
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