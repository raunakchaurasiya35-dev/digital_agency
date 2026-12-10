export type BlogCategory =
  | "Video Editing"
  | "SEO & AEO"
  | "Web & Software"
  | "Graphic Design"
  | "Social Media";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  points?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readTime: string;
  publishedAt: string;
  publishedISO: string;
  author: string;
  authorRole: string;
  authorInitials: string;
  image: string;
  alt: string;
  featured?: boolean;
  tags: string[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-hit-70-percent-retention-instagram-reels-editing",
    title:
      "How to Hit 70%+ Retention on Instagram Reels With Pro Video Editing",
    excerpt:
      "Learn the exact 3-second visual hook framework, sound design pacing, and kinetic typography cuts we use to scale client Reels past 1M+ organic views.",
    category: "Video Editing",
    readTime: "6 min read",
    publishedAt: "Dec 06, 2026",
    publishedISO: "2026-12-06",
    author: "Yash Tripathi",
    authorRole: "Founder & Creative Director",
    authorInitials: "YT",
    image: "/vedio.png",
    alt: "High-retention Instagram Reels and 4K video editing workflow by Yash Digital Agency",
    featured: true,
    tags: ["Video Editing", "Reels Retention", "Sound Design", "Hooks"],
    sections: [
      {
        id: "why-reels-die-early",
        heading: "Why Most Business Reels Die in the First 2 Seconds",
        paragraphs: [
          "Instagram's distribution algorithm prioritizes average watch time and replays over almost every other metric. If viewers scroll past your Reel before the 3-second mark, even the best script never reaches non-followers.",
          "Most brands lose viewers because of slow intros, static camera angles, and raw unedited audio. Replacing dead air with an immediate visual change and a clear value promise fixes drop-off immediately.",
        ],
      },
      {
        id: "four-part-editing-stack",
        heading: "The 4-Part High-Retention Editing Stack",
        paragraphs: [
          "At Yash Digital, every short-form edit goes through a repeatable retention checklist before export:",
        ],
        points: [
          "0–3s Pattern Interrupt: Open with a zoom punch-in, bold kinetic caption, and a crisp riser sound effect.",
          "Micro-Pacing Every 2.5 Seconds: Shift framing, add subtle B-roll overlays, or highlight keywords so the eye never gets bored.",
          "Layered SFX & Clean Audio: Voice clarity comes first—EQ vocals cleanly, duck background music to -22dB, and accent key transitions.",
          "Seamless Loop Ending: Cut the final sentence cleanly so the last frame flows back into the opening hook for automatic replays.",
        ],
      },
      {
        id: "views-to-leads",
        heading: "Turning Viral Views Into Qualified Leads",
        paragraphs: [
          "Views alone do not pay bills. Pair every high-retention Reel with a single clear call-to-action—such as commenting a keyword or tapping your bio link—connected directly to your WhatsApp or fast Next.js landing page.",
        ],
      },
    ],
  },
  {
    slug: "complete-technical-seo-aeo-checklist-for-2026",
    title:
      "100% Technical SEO & AI Search (AEO) Checklist to Rank #1 on Google",
    excerpt:
      "From JSON-LD structured schema and Core Web Vitals to Answer Engine Optimization for AI Overviews—here is how modern websites win organic traffic.",
    category: "SEO & AEO",
    readTime: "7 min read",
    publishedAt: "Dec 03, 2026",
    publishedISO: "2026-12-03",
    author: "Vansh Tripathi",
    authorRole: "Co-Founder & Tech Lead",
    authorInitials: "VT",
    image: "/seo.png",
    alt: "Technical SEO and AI Search Optimization checklist by Yash Digital Agency",
    tags: ["Technical SEO", "AEO", "JSON-LD Schema", "Google Rankings"],
    sections: [
      {
        id: "search-beyond-keywords",
        heading: "Search Has Evolved Beyond Basic Keywords",
        paragraphs: [
          "Ranking on Google today requires clean technical architecture alongside clear, direct answers that both Google's crawler and AI Overviews can parse effortlessly.",
          "Slow template websites with bloated plugins struggle to pass Core Web Vitals and lose rankings to lightweight, server-rendered competitors.",
        ],
      },
      {
        id: "technical-seo-foundations",
        heading: "Non-Negotiable Technical SEO Foundations",
        paragraphs: [
          "Every site we ship at Yash Digital includes these technical essentials out of the box:",
        ],
        points: [
          "Strict Heading Hierarchy: One clear H1 per page, logical H2/H3 structure, and zero skipped heading levels.",
          "Rich JSON-LD Schema: Organization, LocalBusiness, Service, FAQPage, and BreadcrumbList schemas for rich search snippets.",
          "95+ Core Web Vitals: Next.js Image optimization, minimal JavaScript payloads, and zero Cumulative Layout Shift (CLS).",
          "Clean Crawlability: Dynamic canonical URLs, automated XML sitemaps, and properly configured robots.txt.",
        ],
      },
    ],
  },
  {
    slug: "why-nextjs-mern-beats-slow-template-websites",
    title:
      "Why Custom Next.js & MERN Websites Outperform Slow Template Sites",
    excerpt:
      "A 3-second delay kills over 40% of mobile leads. See how custom Server-Side Rendered Next.js architecture boosts speed, SEO rankings, and conversion rates.",
    category: "Web & Software",
    readTime: "5 min read",
    publishedAt: "Nov 29, 2026",
    publishedISO: "2026-11-29",
    author: "Vansh Tripathi",
    authorRole: "Co-Founder & Tech Lead",
    authorInitials: "VT",
    image: "/software.png",
    alt: "Custom Next.js and MERN stack web development performance comparison",
    tags: ["Next.js", "MERN Stack", "Core Web Vitals", "Web Performance"],
    sections: [
      {
        id: "hidden-cost-page-builders",
        heading: "The Hidden Cost of Bloated Page Builders",
        paragraphs: [
          "Drag-and-drop site builders load dozens of unused stylesheets and third-party scripts on every visit. On 4G mobile networks, visitors bounce before your hero section even finishes rendering.",
          "Every bounced visitor from a paid Google or Meta ad directly increases your cost-per-lead.",
        ],
      },
      {
        id: "nextjs-multiplies-roi",
        heading: "How Custom Next.js Architecture Multiplies ROI",
        paragraphs: [
          "Building with Next.js App Router, Tailwind CSS, and MongoDB gives your business full control over speed, security, and scalability:",
        ],
        points: [
          "Instant First Paint via Server-Side Rendering and Static Generation.",
          "Zero plugin vulnerabilities or recurring page-builder bloat.",
          "Custom admin panels, CRM workflows, and WhatsApp lead routing tailored to your exact operations.",
          "100% codebase ownership with zero vendor lock-in.",
        ],
      },
    ],
  },
  {
    slug: "high-ctr-graphic-design-and-ad-creatives-guide",
    title:
      "High-CTR Graphic Design: How Visual Hierarchy Cuts Your Ad Cost by 40%",
    excerpt:
      "Thumbnails, carousels, and Meta static ads succeed when viewers grasp your offer in under 1.5 seconds. Break down the exact design rules that convert.",
    category: "Graphic Design",
    readTime: "5 min read",
    publishedAt: "Nov 24, 2026",
    publishedISO: "2026-11-24",
    author: "Yash Tripathi",
    authorRole: "Founder & Creative Director",
    authorInitials: "YT",
    image: "/graphic.png",
    alt: "High-CTR graphic design, thumbnails, and Meta ad creatives guide",
    tags: ["Graphic Design", "Ad Creatives", "Thumbnails", "CTR"],
    sections: [
      {
        id: "clarity-beats-clutter",
        heading: "Clarity Always Beats Visual Clutter",
        paragraphs: [
          "When businesses cram five offers, ten bullet points, and three fonts into one ad creative, viewers scroll right past. Premium brands use generous contrast, one focal point, and a bold 4–6 word headline.",
        ],
      },
      {
        id: "three-rules-static-creatives",
        heading: "3 Rules for Scroll-Stopping Static Creatives",
        paragraphs: [
          "Apply these three layout standards across your Meta ads, Instagram carousels, and YouTube thumbnails:",
        ],
        points: [
          "1.5-Second Glance Test: Your core benefit and visual proof must be readable even when shrunk to mobile feed size.",
          "High-Contrast Focal Palette: Pair clean neutral surfaces with one unmistakable action color so the eye lands directly on your CTA.",
          "Consistent Brand Typography: Repeatable grid systems build instant recognition across every impression.",
        ],
      },
    ],
  },
  {
    slug: "90-day-organic-social-media-lead-funnel-system",
    title:
      "The 90-Day Social Media System That Turns Followers Into Booked Calls",
    excerpt:
      "Stop posting random trends with zero ROI. Use this 3-pillar content matrix and DM-to-call funnel to generate consistent inbound client inquiries.",
    category: "Social Media",
    readTime: "6 min read",
    publishedAt: "Nov 18, 2026",
    publishedISO: "2026-11-18",
    author: "Yash Tripathi",
    authorRole: "Founder & Creative Director",
    authorInitials: "YT",
    image: "/social.png",
    alt: "90-day organic social media management and lead funnel blueprint",
    tags: ["Social Media", "Content Strategy", "Lead Generation", "Instagram"],
    sections: [
      {
        id: "why-random-posting-fails",
        heading: "Why Random Posting Never Builds Inbound Pipeline",
        paragraphs: [
          "Entertainment reels attract views, but without authority breakdowns and client proof, your audience never sees you as the obvious choice to hire.",
        ],
      },
      {
        id: "three-pillar-content-mix",
        heading: "The 3-Pillar Weekly Content Mix",
        paragraphs: [
          "Balance your weekly publishing calendar across three intentional formats:",
        ],
        points: [
          "40% Reach Content: Fast-paced Reels addressing common industry mistakes and high-curiosity hooks.",
          "35% Authority Content: Step-by-step carousels and behind-the-scenes frameworks showing how you deliver results.",
          "25% Conversion Content: Client case studies, before/after breakdowns, and direct offers leading to WhatsApp or discovery calls.",
        ],
      },
    ],
  },
  {
    slug: "google-and-meta-ads-roas-scaling-playbook",
    title:
      "Google & Meta Ads Playbook: Scaling Profitable Leads Without Wasting Budget",
    excerpt:
      "How to pair high-retention video ads, Conversions API tracking, and dedicated Next.js landing pages to lower CPL and scale ROAS predictably.",
    category: "SEO & AEO",
    readTime: "6 min read",
    publishedAt: "Nov 12, 2026",
    publishedISO: "2026-11-12",
    author: "Vansh Tripathi",
    authorRole: "Co-Founder & Tech Lead",
    authorInitials: "VT",
    image: "/add.png",
    alt: "Google Ads and Meta PPC ROAS scaling strategy by Yash Digital Agency",
    tags: ["Google Ads", "Meta Ads", "ROAS", "Lead Funnels"],
    sections: [
      {
        id: "fix-tracking-and-speed",
        heading: "Fix Tracking and Landing Speed Before Increasing Spend",
        paragraphs: [
          "Scaling ad budgets on broken conversion tracking or a slow homepage only multiplies wasted spend. Always verify Pixel, Conversions API (CAPI), and Google Tag events first.",
        ],
      },
      {
        id: "creative-testing-advantage",
        heading: "Creative Testing Is the Real Bidding Advantage",
        paragraphs: [
          "Modern ad algorithms optimize targeting automatically when fed winning creatives:",
        ],
        points: [
          "Launch 3 distinct hook angles per week (problem-led, proof-led, and founder-led).",
          "Send ad clicks to a fast, message-matched landing page with instant WhatsApp and phone CTAs.",
          "Cut underperforming creatives quickly and scale winning ad sets based on real qualified lead cost.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}