"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiPhone,
  FiMapPin,
  FiAward,
  FiStar,
  FiTrendingUp,
  FiShield,
  FiZap,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import type { ServiceDetail } from "@/data/servicesData";

const typewriterPhrases = [
  "& SEO & Growth Systems",
  "& High-Retention Reels",
  "& Custom Next.js Apps",
  "& Luxury Brand Design",
  "& Social Media Scale",
];

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
}

function buildWedgePath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number
) {
  const p1 = polar(cx, cy, rOut, startDeg);
  const p2 = polar(cx, cy, rOut, endDeg);
  const p3 = polar(cx, cy, rIn, endDeg);
  const p4 = polar(cx, cy, rIn, startDeg);
  return `M ${p1.x} ${p1.y} A ${rOut} ${rOut} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rIn} ${rIn} 0 0 0 ${p4.x} ${p4.y} Z`;
}

const trustBarItems = [
  { icon: FiAward, text: "Full-Stack Creative & Tech Agency", color: "text-[#EF2326]" },
  { icon: FiTrendingUp, text: "100% On-Page & Technical SEO", color: "text-sky-600" },
  { icon: FiStar, text: "4.9/5 Client Satisfaction Rating", color: "text-amber-500" },
  { icon: FiShield, text: "100% Code & Asset Ownership", color: "text-emerald-600" },
  { icon: FiZap, text: "100+ Projects Delivered Globally", color: "text-orange-500" },
];

export default function HeroSection({ servicesData }: { servicesData: ServiceDetail[] }) {
  const router = useRouter();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeIdx, setActiveIdx] = useState(4);

  const activeServiceIndex = Math.min(activeIdx, Math.max(servicesData.length - 1, 0));
  const activeSegment = servicesData[activeServiceIndex];

  useEffect(() => {
    const current = typewriterPhrases[phraseIdx];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (typedText.length < current.length) {
        timer = setTimeout(() => {
          setTypedText(current.slice(0, typedText.length + 1));
        }, 65);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1600);
      }
    } else {
      if (typedText.length > 0) {
        timer = setTimeout(() => {
          setTypedText(current.slice(0, typedText.length - 1));
        }, 35);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % typewriterPhrases.length);
        }, 250);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIdx]);

  const whatsappUrl =
    "https://wa.me/918874984672?text=" +
    encodeURIComponent(
      `Hi Yash Digital! I'm interested in ${activeSegment?.shortTitle ?? "your services"}. Let's discuss my project.`
    );

  const cx = 270;
  const cy = 270;
  const rIn = 92;
  const rOut = 200;
  const total = Math.max(servicesData.length, 1);
  const step = 360 / total;
  const gap = 3.2;

  if (!servicesData.length) {
    return (
      <section className="flex min-h-[420px] items-center justify-center bg-[#F8FAFC] px-4 text-center">
        <p className="text-sm font-semibold text-slate-500">Our services are being updated. Please check back soon.</p>
      </section>
    );
  }

  return (
    <section
      aria-label="Yash Digital Agency Hero"
      className="relative w-full pt-24 sm:pt-28 lg:pt-32 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#DCEBFF] via-[#EEF5FF] to-[#F7ECF6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.34)_0%,rgba(147,197,253,0.18)_48%,transparent_75%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 h-[480px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.22)_0%,rgba(191,219,254,0.28)_50%,transparent_75%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/4 h-[380px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.24)_0%,rgba(147,197,253,0.18)_52%,transparent_78%)] blur-3xl"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-12 left-0 w-full h-40 sm:h-56"
      >
        <path
          fill="#93C5FD"
          fillOpacity="0.42"
          d="M0,132L60,118C120,104,240,76,360,88C480,100,600,152,720,160C840,168,960,132,1080,112C1200,92,1320,88,1380,86L1440,84L1440,240L0,240Z"
        />
        <path
          fill="#BFDBFE"
          fillOpacity="0.65"
          d="M0,172L80,156C160,140,320,108,480,120C640,132,800,188,960,184C1120,180,1280,116,1360,92L1440,68L1440,240L0,240Z"
        />
        <path
          fill="#FCE7F3"
          fillOpacity="0.45"
          d="M0,204L90,192C180,180,360,156,540,162C720,168,900,204,1080,196C1260,188,1350,152,1440,136L1440,240L0,240Z"
        />
      </svg>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-red-200/80 shadow-xs mb-6">
              <span className="w-2 h-2 rounded-full bg-[#EF2326]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                Digital Growth &amp; Creative Agency
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.6rem] font-extrabold tracking-tight leading-[1.1] text-[#0F172A]">
              Full-Stack Digital Partner For
              <span className="block mt-1.5 min-h-[2.2em] sm:min-h-[1.25em] italic font-extrabold text-[#EF2326]">
                {typedText}
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.88em] bg-[#EF2326] ml-1 align-middle animate-pulse"
                />
              </span>
              <span className="sr-only">
                Yash Digital Agency — Video Editing, Graphic Designing, Software
                Development, Digital Marketing, SEO &amp; Social Media Management
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-700 max-w-xl leading-relaxed">
              <strong className="text-slate-950 font-semibold">
                Yash Digital Agency
              </strong>{" "}
              helps ambitious brands dominate online with high-retention video
              editing, luxury graphic design, custom Next.js software, and 100%
              Technical SEO engineered for measurable revenue.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/contact"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-[0_10px_25px_rgba(239,35,38,0.32)] group"
              >
                <span>Claim Free Growth Audit</span>
                <FiArrowRight className="text-base group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white/95 hover:bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-xs"
              >
                <FaWhatsapp className="text-base text-[#16A34A]" />
                <span>WhatsApp Direct</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-blue-100 shadow-xs text-xs font-medium text-slate-700">
                <FiMapPin className="text-[#EF2326]" /> India · Global Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-blue-100 shadow-xs text-xs font-medium text-slate-700">
                <FiAward className="text-[#EF2326]" /> 100+ Projects Delivered
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-blue-100 shadow-xs text-xs font-medium text-slate-700">
                <FiStar className="text-amber-400 fill-amber-400" /> 4.9 Client Rating
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: 7-SEGMENT CLICKABLE ARROW GRAPH */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[500px] mx-auto">
              <svg
                viewBox="0 0 540 540"
                className="w-full h-auto drop-shadow-[0_14px_32px_rgba(15,23,42,0.09)] select-none outline-none"
                style={{ outline: "none", WebkitTapHighlightColor: "transparent" }}
                role="img"
                aria-label="Interactive 7-Step Digital Growth Services Wheel"
              >
                <defs>
                  <filter id="wedgeShadow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow
                      dx="0"
                      dy="4"
                      stdDeviation="5"
                      floodColor="#0f172a"
                      floodOpacity="0.09"
                    />
                  </filter>
                </defs>

                {servicesData.map((seg, i) => {
                  const startDeg = -180 + i * step + gap / 2;
                  const endDeg = -180 + (i + 1) * step - gap / 2;
                  const midDeg = (startDeg + endDeg) / 2;
                  const isActive = i === activeServiceIndex;

                  const wedgePath = buildWedgePath(
                    cx,
                    cy,
                    rIn,
                    rOut,
                    startDeg,
                    endDeg
                  );

                  const labelPos = polar(cx, cy, 148, midDeg);
                  const badgePos = polar(cx, cy, rOut + 6, midDeg);

                  const arrowTip = polar(cx, cy, rOut + 12, endDeg + 6);
                  const arrowBase1 = polar(cx, cy, rOut - 10, endDeg - 4);
                  const arrowBase2 = polar(cx, cy, rOut + 24, endDeg - 4);

                  return (
                    <g
                      key={seg.slug}
                      onMouseEnter={() => setActiveIdx(i)}
                      onClick={() => router.push(`/services/${seg.slug}`)}
                      onMouseDown={(e) => e.preventDefault()}
                      className="cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
                      style={{
                        outline: "none",
                        WebkitTapHighlightColor: "transparent",
                      }}
                      role="link"
                      tabIndex={0}
                      aria-label={`Open ${seg.shortTitle} page`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          router.push(`/services/${seg.slug}`);
                        }
                      }}
                    >
                      <polygon
                        points={`${arrowTip.x},${arrowTip.y} ${arrowBase1.x},${arrowBase1.y} ${arrowBase2.x},${arrowBase2.y}`}
                        fill={seg.wheelColor}
                        opacity={isActive ? 1 : 0.88}
                      />

                      <path
                        d={wedgePath}
                        fill={isActive ? "#F8FAFC" : "#FFFFFF"}
                        stroke={isActive ? seg.wheelColor : "#E2E8F0"}
                        strokeWidth={isActive ? 3 : 1.2}
                        filter="url(#wedgeShadow)"
                      />

                      <text
                        x={labelPos.x}
                        y={labelPos.y - 6}
                        textAnchor="middle"
                        className="fill-slate-900 font-bold text-[12px] pointer-events-none"
                      >
                        {seg.wheelLine1}
                      </text>
                      <text
                        x={labelPos.x}
                        y={labelPos.y + 10}
                        textAnchor="middle"
                        className="fill-slate-700 font-semibold text-[11.5px] pointer-events-none"
                      >
                        {seg.wheelLine2}
                      </text>

                      <circle
                        cx={badgePos.x}
                        cy={badgePos.y}
                        r={isActive ? 18 : 16}
                        fill={seg.wheelColor}
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        x={badgePos.x}
                        y={badgePos.y + 4.5}
                        textAnchor="middle"
                        className="fill-white font-bold text-[13px] pointer-events-none"
                      >
                        {seg.wheelNum}
                      </text>
                    </g>
                  );
                })}

                <circle
                  cx={cx}
                  cy={cy}
                  r={78}
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="2"
                  filter="url(#wedgeShadow)"
                />

                <circle
                  cx={cx}
                  cy={cy}
                  r={66}
                  fill="none"
                  stroke="#EF2326"
                  strokeWidth="2.2"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from={`0 ${cx} ${cy}`}
                    to={`360 ${cx} ${cy}`}
                    dur="12s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle
                  cx={cx}
                  cy={cy}
                  r={52}
                  fill="none"
                  stroke="#FCA5A5"
                  strokeWidth="1.5"
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from={`360 ${cx} ${cy}`}
                    to={`0 ${cx} ${cy}`}
                    dur="18s"
                    repeatCount="indefinite"
                  />
                </circle>

                <rect x={cx - 18} y={cy - 18} width="9" height="36" rx="2.5" fill="#EF2326" />
                <rect x={cx - 4.5} y={cy - 10} width="9" height="28" rx="2.5" fill="#EF2326" />
                <rect x={cx + 9} y={cy - 22} width="9" height="40" rx="2.5" fill="#EF2326" />
              </svg>

              {/* Clickable Preview Card Below Wheel */}
              <Link
                href={`/services/${activeSegment.slug}`}
                className="mt-2 rounded-2xl bg-white/95 hover:bg-white backdrop-blur-md border border-blue-100 hover:border-[#EF2326]/40 p-4 shadow-sm hover:shadow-md flex items-center justify-between gap-4 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: activeSegment.wheelColor }}
                  >
                    {activeSegment.wheelNum}
                  </span>
                  <div>
                    <h2 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#EF2326] transition-colors">
                      {activeSegment.shortTitle}
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {activeSegment.wheelDesc}
                    </p>
                  </div>
                </div>

                <span className="w-9 h-9 rounded-full bg-[#EF2326] group-hover:bg-[#DC2626] text-white flex items-center justify-center shrink-0 transition-colors shadow-sm">
                  <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM AUTHORITY BAR */}
      <div className="relative z-10 w-full bg-white border-t border-slate-200/80 py-4 px-5 sm:px-8 lg:px-12 shadow-[0_-4px_20px_rgba(15,23,42,0.04)]">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3">
          {trustBarItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-slate-800"
              >
                <Icon className={`text-base shrink-0 ${item.color}`} />
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* FLOATING CALL & WHATSAPP */}
      <a
        href="tel:+918874984672"
        aria-label="Call Yash Digital Agency"
        className="fixed bottom-5 left-5 z-40 w-12 h-12 rounded-full bg-[#EF2326] hover:bg-[#DC2626] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(239,35,38,0.45)] hover:scale-105 transition-transform"
      >
        <FiPhone className="text-xl" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Yash Digital Agency"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#16A34A] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:scale-105 transition-transform"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </section>
  );
}