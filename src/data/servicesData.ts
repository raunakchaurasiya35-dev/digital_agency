export interface ServiceDeliverable {
  title: string;
  desc: string;
  tag: string;
}

export interface ServiceCaseStudy {
  tag: string;
  title: string;
  result: string;
  desc: string;
  image: string;
}

export interface ServiceStep {
  title: string;
  desc: string;
}

export interface ServiceBannerStat {
  value: string;
  label: string;
  accent?: "white" | "amber" | "red";
}

export interface ServiceTestimonial {
  quote: string;
  name: string;
  meta: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceDetail {
  slug: string;
  wheelNum: number;
  wheelLine1: string;
  wheelLine2: string;
  wheelColor: string;
  badge: string;
  headlineDark: string;
  headlineRedItalic: string;
  shortTitle: string;
  wheelDesc: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
  alt: string;
  topStatValue: string;
  topStatLabel: string;
  bottomStatValue: string;
  bottomStatLabel: string;
  turnaround: string;
  deliverablesEyebrow: string;
  deliverablesHeading: string;
  deliverables: ServiceDeliverable[];
  caseStudies: ServiceCaseStudy[];
  processHeading: string;
  process: ServiceStep[];
  bannerStats: ServiceBannerStat[];
  testimonial: ServiceTestimonial;
  ctaHeadlineDark: string;
  ctaHeadlineRedItalic: string;
  ctaSubcopy: string;
  ctaFormTitle: string;
  ctaSelectOptions: string[];
  ctaButtonText: string;
  tools: string[];
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "website-software-development",
    wheelNum: 1,
    wheelLine1: "Website &",
    wheelLine2: "Software Dev",
    wheelColor: "#0EA5E9",
    badge: "CUSTOM WEB & SOFTWARE ENGINEERING",
    headlineDark: "Websites & Apps Built",
    headlineRedItalic: "& Engineered to Convert",
    shortTitle: "Custom Next.js & MERN Software",
    wheelDesc:
      "Blazing-fast websites, admin panels, and web apps engineered for 99/100 Core Web Vitals.",
    heroDescription:
      "builds custom Next.js websites, MERN stack web apps, and automated admin dashboards with zero template bloat—so pages load instantly and turn visitors into booked clients.",
    primaryCta: "Get a Free Tech Audit",
    secondaryCta: "Explore Architecture",
    image: "/software.png",
    alt: "Custom Next.js and MERN stack software development by Yash Digital",
    topStatValue: "99/100",
    topStatLabel: "Core Web Vitals",
    bottomStatValue: "3.2×",
    bottomStatLabel: "faster load speed",
    turnaround: "2–4 Weeks",
    deliverablesEyebrow: "WHAT WE BUILD",
    deliverablesHeading:
      "Every Digital Product Your Brand Needs, Engineered to Perform",
    deliverables: [
      {
        title: "Next.js Business Websites",
        desc: "Server-Side Rendered, SEO-native sites designed for sub-second loading and high lead conversion.",
        tag: "99/100 Core Web Vitals",
      },
      {
        title: "Full-Stack MERN Web Apps",
        desc: "Custom MongoDB, Express, React, and Node.js applications tailored to your exact workflows.",
        tag: "Scalable Architecture",
      },
      {
        title: "Admin Panels & Custom CRMs",
        desc: "Role-based dashboards for lead tracking, billing, inventory, and live team analytics.",
        tag: "Zero Spreadsheets",
      },
      {
        title: "High-Speed E-Commerce",
        desc: "Custom storefronts with Razorpay/UPI checkout, dynamic filters, and instant order alerts.",
        tag: "Conversion Ready",
      },
      {
        title: "API & WhatsApp Automation",
        desc: "Seamless third-party integrations, webhooks, and automated WhatsApp lead notifications.",
        tag: "Real-Time Sync",
      },
      {
        title: "Performance & Tech SEO",
        desc: "Clean semantic HTML, JSON-LD schema, dynamic sitemaps, and 100% source code ownership.",
        tag: "Full GitHub Handover",
      },
    ],
    caseStudies: [
      {
        tag: "NEXT.JS + SEO",
        title: "SEO-Engineered Multi-City Service Platform",
        result: "280% organic leads",
        desc: "Rebuilt on Next.js & MongoDB with programmatic location pages and 99/100 Core Web Vitals.",
        image: "/software.png",
      },
      {
        tag: "MERN DASHBOARD",
        title: "Real-Time Client Portal & Operations CRM",
        result: "60% faster workflows",
        desc: "Replaced manual spreadsheets with automated lead tracking and invoicing for a 40-person team.",
        image: "/seo.png",
      },
      {
        tag: "CUSTOM STOREFRONT",
        title: "High-Speed Product Catalog & Inquiry Engine",
        result: "0.8s mobile load",
        desc: "Mobile-first Next.js catalog with instant WhatsApp quote routing and zero layout shift.",
        image: "/graphic.png",
      },
    ],
    processHeading: "From Idea to Live Deployment in 4 Steps",
    process: [
      {
        title: "Scope & Wireframes",
        desc: "We map user flows, database architecture, and mobile-first UI screens before coding.",
      },
      {
        title: "UI & Frontend Build",
        desc: "Pixel-sharp Next.js & Tailwind interfaces engineered for speed and crisp readability.",
      },
      {
        title: "Backend, APIs & SEO",
        desc: "MongoDB models, secure endpoints, JSON-LD schema, and dynamic XML sitemaps wired in.",
      },
      {
        title: "QA & Cloud Launch",
        desc: "Cross-device testing, Vercel/cloud deployment, and full GitHub codebase ownership.",
      },
    ],
    bannerStats: [
      { value: "99/100", label: "Core Web Vitals", accent: "white" },
      { value: "280%", label: "Organic traffic lift", accent: "amber" },
      { value: "60%", label: "Faster team workflows", accent: "white" },
      { value: "4.9★", label: "Client rating", accent: "red" },
    ],
    testimonial: {
      quote:
        "Yash Digital ne hamari purani slow website ko Next.js aur MongoDB par rebuild kiya. 99/100 Core Web Vitals aur proper Technical SEO ke baad 3 mahine mein leads triple ho gayi.",
      name: "Ananya Mehta",
      meta: "Velox Tech · Software & Technical SEO",
    },
    ctaHeadlineDark: "Ready to Launch a Website That",
    ctaHeadlineRedItalic: "Converts?",
    ctaSubcopy:
      "Free 15-minute tech audit, custom architecture plan within 24 hours, 100% source code ownership.",
    ctaFormTitle: "Fast-Track Your Software Project",
    ctaSelectOptions: [
      "Next.js Business Website",
      "Full-Stack MERN Web App",
      "Admin Panel / Custom CRM",
      "E-Commerce Storefront",
      "Website Speed & SEO Rebuild",
    ],
    ctaButtonText: "Request Free Tech Audit",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    faqs: [
      {
        q: "Why Next.js instead of basic template builders?",
        a: "Custom Next.js websites load 3x faster, score 95–99/100 on Core Web Vitals, have zero plugin bloat, and rank significantly faster on Google.",
      },
      {
        q: "Do I get 100% ownership of the code and database?",
        a: "Yes. You receive complete access to your GitHub repository, domain, hosting, and MongoDB database with zero vendor lock-in.",
      },
      {
        q: "How long does a custom website or web app take?",
        a: "Business websites launch in 10–14 days, while custom MERN dashboards and full-stack platforms take 3–4 weeks.",
      },
      {
        q: "Is 100% On-Page & Technical SEO included?",
        a: "Yes. Every build ships with semantic HTML, dynamic metadata, JSON-LD schema, and automated XML sitemaps.",
      },
    ],
    seoTitle: "Custom Website & Software Development | Yash Digital Agency",
    seoDescription:
      "Blazing-fast Next.js websites, MERN stack web apps, and custom CRM dashboards built for 99/100 Core Web Vitals and 100% Technical SEO.",
    keywords: [
      "Next.js Web Development",
      "MERN Stack Development",
      "Custom Software Agency",
      "Yash Digital Agency",
    ],
  },
  {
    slug: "seo-local-search-growth",
    wheelNum: 2,
    wheelLine1: "SEO & Local",
    wheelLine2: "Search Growth",
    wheelColor: "#F97316",
    badge: "100% TECHNICAL SEO & AI SEARCH (AEO)",
    headlineDark: "Dominate Google Page 1",
    headlineRedItalic: "& AI Overviews",
    shortTitle: "100% On-Page & Technical SEO",
    wheelDesc:
      "Programmatic SEO, JSON-LD schema, and local search dominance built for #1 Google rankings.",
    heroDescription:
      "engineers 100% On-Page SEO, rich JSON-LD schema, Google Map 3-Pack dominance, and AI-ready content architecture—so high-intent buyers find your brand first.",
    primaryCta: "Claim Free SEO Audit",
    secondaryCta: "See SEO Framework",
    image: "/seo.png",
    alt: "100% Technical SEO, Local SEO, and AI Search Optimization by Yash Digital",
    topStatValue: "280%",
    topStatLabel: "organic traffic lift",
    bottomStatValue: "Top 3",
    bottomStatLabel: "Google Map Pack",
    turnaround: "Live Setup in 7 Days",
    deliverablesEyebrow: "WHAT WE OPTIMIZE",
    deliverablesHeading:
      "Every Search Signal Google & AI Engines Look For",
    deliverables: [
      {
        title: "Deep Technical SEO Audits",
        desc: "Fixing crawl errors, broken canonicals, indexing blocks, and Core Web Vitals bottlenecks.",
        tag: "Clean Crawlability",
      },
      {
        title: "Rich JSON-LD Schema",
        desc: "Organization, LocalBusiness, Service, FAQPage, and BreadcrumbList schemas for rich snippets.",
        tag: "Structured Data",
      },
      {
        title: "AI Search & AEO Readiness",
        desc: "Entity-rich content built to get cited in Google AI Overviews and modern AI search answers.",
        tag: "Next-Gen Search",
      },
      {
        title: "Local SEO & Map 3-Pack",
        desc: "Google Business Profile optimization, local citations, and geo-targeted service pages.",
        tag: "High-Intent Calls",
      },
      {
        title: "Programmatic City Pages",
        desc: "Multi-city landing pages engineered to capture high-converting commercial search terms.",
        tag: "Pan-India Scale",
      },
      {
        title: "Monthly Rank & Lead Reports",
        desc: "Transparent Search Console and GA4 dashboards focused on actual inbound leads.",
        tag: "Zero Vanity Metrics",
      },
    ],
    caseStudies: [
      {
        tag: "TECHNICAL SEO",
        title: "Multi-City Service Enterprise Organic Scale",
        result: "280% traffic growth",
        desc: "Programmatic location pages + JSON-LD schema tripled inbound organic inquiries in 90 days.",
        image: "/seo.png",
      },
      {
        tag: "LOCAL MAP PACK",
        title: "Varanasi & Metro Google Business Dominance",
        result: "Top 3 Map Pack",
        desc: "Consistent local calls driven by GMB optimization, review signals, and local landing pages.",
        image: "/software.png",
      },
      {
        tag: "AEO + CONTENT",
        title: "B2B Authority Hub & AI Overview Visibility",
        result: "3.1× organic clicks",
        desc: "Structured playbooks and FAQ schema capturing featured snippets across 40+ buyer keywords.",
        image: "/add.png",
      },
    ],
    processHeading: "From Invisible to Page 1 in 4 Steps",
    process: [
      {
        title: "Crawl & Gap Audit",
        desc: "We inspect your technical health, index coverage, and competitor keyword opportunities.",
      },
      {
        title: "On-Page & Schema Fix",
        desc: "Optimizing H1–H3 structure, metadata, internal linking, and rich JSON-LD structured data.",
      },
      {
        title: "Authority & Local Push",
        desc: "Launching commercial service pages, SEO playbooks, and Google Business Profile signals.",
      },
      {
        title: "Track & Compound",
        desc: "Monthly keyword expansion and CRO tweaks to maximize calls from organic search traffic.",
      },
    ],
    bannerStats: [
      { value: "280%", label: "Organic traffic lift", accent: "white" },
      { value: "Top 3", label: "Local Map Pack", accent: "amber" },
      { value: "99/100", label: "Technical SEO score", accent: "white" },
      { value: "4.9★", label: "Client rating", accent: "red" },
    ],
    testimonial: {
      quote:
        "Performance marketing aur On-Page SEO dono ek hi team handle karti hai, isliye funnel mein koi gap nahi rehta. Har mahine organic rankings aur calls clearly badh rahi hain.",
      name: "Neha Sharma",
      meta: "Luxe Living · Digital Marketing & SEO",
    },
    ctaHeadlineDark: "Ready to Own Google Page 1",
    ctaHeadlineRedItalic: "Organically?",
    ctaSubcopy:
      "Free 15-minute SEO & AEO audit, custom keyword roadmap within 24 hours, 100% white-hat execution.",
    ctaFormTitle: "Fast-Track Your SEO Growth",
    ctaSelectOptions: [
      "100% Technical SEO Overhaul",
      "Local SEO & Map 3-Pack Boost",
      "AI Search (AEO) Optimization",
      "Programmatic Multi-City SEO",
      "Full SEO + Content Retainer",
    ],
    ctaButtonText: "Request Free SEO Audit",
    tools: ["Search Console", "GA4", "JSON-LD Schema", "Local GMB", "AEO Systems"],
    faqs: [
      {
        q: "How long does SEO take to show measurable results?",
        a: "Technical fixes and Local GMB improvements show lift within 30 days, while competitive organic rankings compound strongly over 60 to 90 days.",
      },
      {
        q: "What is AEO (Answer Engine Optimization)?",
        a: "AEO structures your pages with clean entities, FAQs, and JSON-LD schema so Google AI Overviews and AI assistants cite your business directly.",
      },
      {
        q: "Do you handle both local and national SEO?",
        a: "Yes. We run hyper-local Map Pack campaigns as well as pan-India and global programmatic SEO campaigns.",
      },
      {
        q: "Will I get monthly ranking and lead reports?",
        a: "Yes. You receive a clear monthly breakdown of ranking jumps, organic impressions, and inbound inquiries.",
      },
    ],
    seoTitle: "100% Technical SEO & Local Search Growth | Yash Digital Agency",
    seoDescription:
      "Rank #1 on Google and AI Overviews with 100% On-Page SEO, JSON-LD schema, and local search optimization by Yash Digital Agency.",
    keywords: [
      "Technical SEO Agency",
      "Local SEO Services",
      "AI Search Optimization AEO",
      "Google Ranking Agency",
    ],
  },
  {
    slug: "google-meta-paid-ads",
    wheelNum: 3,
    wheelLine1: "Google & Meta",
    wheelLine2: "Paid Ads",
    wheelColor: "#475569",
    badge: "PERFORMANCE MARKETING & PPC",
    headlineDark: "High-Intent Paid Ads",
    headlineRedItalic: "& Predictable ROAS",
    shortTitle: "High-ROAS Performance Ads",
    wheelDesc:
      "Conversion-focused Meta & Google ad funnels engineered to generate qualified leads daily.",
    heroDescription:
      "stops wasted ad spend on vanity clicks. We pair scroll-stopping ad creatives, Conversions API tracking, and dedicated landing funnels to deliver lowest cost-per-lead.",
    primaryCta: "Claim Free Ad Audit",
    secondaryCta: "See Funnel Process",
    image: "/add.png",
    alt: "Google Ads and Meta PPC performance marketing by Yash Digital",
    topStatValue: "4.6×",
    topStatLabel: "avg. paid ROAS",
    bottomStatValue: "-41%",
    bottomStatLabel: "lower cost-per-lead",
    turnaround: "Launch in 5–7 Days",
    deliverablesEyebrow: "WHAT WE RUN",
    deliverablesHeading:
      "Every Paid Channel Your Brand Needs, Built for Profitable Scale",
    deliverables: [
      {
        title: "Google High-Intent Search",
        desc: "Capture ready-to-buy customers actively searching for your services with tight match types.",
        tag: "Buyer Intent",
      },
      {
        title: "Meta Advantage+ Funnels",
        desc: "Precision Instagram & Facebook campaigns paired with direct-response video and static ads.",
        tag: "4.6× Avg. ROAS",
      },
      {
        title: "Pixel & Conversions API",
        desc: "Server-side CAPI tracking so ad algorithms optimize for real qualified buyers, not bots.",
        tag: "Clean Attribution",
      },
      {
        title: "Weekly Creative Testing",
        desc: "Testing 3+ fresh hooks and visual angles weekly to beat ad fatigue and cut CPL.",
        tag: "In-House Creatives",
      },
      {
        title: "Landing Page CRO",
        desc: "Fast, message-matched Next.js landing pages with instant WhatsApp and call triggers.",
        tag: "Higher Conversion",
      },
      {
        title: "Live ROI Reporting",
        desc: "Clear weekly metrics showing exact ad spend, cost-per-lead, and booked revenue.",
        tag: "100% Transparent",
      },
    ],
    caseStudies: [
      {
        tag: "META VIDEO ADS",
        title: "Direct-Response UGC & Performance Video Ads",
        result: "4.6× paid ROAS",
        desc: "18 hook variations tested across Meta & YouTube to scale monthly ad spend profitably.",
        image: "/add.png",
      },
      {
        tag: "GOOGLE + META",
        title: "High-Intent Lead Funnel for Fintech & SaaS",
        result: "41% lower CPL",
        desc: "Luxury static ad creatives paired with CAPI tracking cut cost-per-lead nearly in half.",
        image: "/graphic.png",
      },
      {
        tag: "SEARCH PPC",
        title: "Local Service Call-Only & Search Campaigns",
        result: "120+ monthly leads",
        desc: "Dedicated Next.js landing pages converting Google Search clicks into instant phone inquiries.",
        image: "/seo.png",
      },
    ],
    processHeading: "From Ad Audit to Profitable Scale in 4 Steps",
    process: [
      {
        title: "Tracking & Offer Audit",
        desc: "We verify Pixel, Conversions API, Google Tag events, and your offer positioning.",
      },
      {
        title: "Ad Creative Production",
        desc: "In-house editors and designers build scroll-stopping video ads and high-CTR static kits.",
      },
      {
        title: "Launch & Signal Test",
        desc: "Controlled budget testing across high-intent keywords and audiences to find winners.",
      },
      {
        title: "Cut Waste & Scale",
        desc: "Weekly bid optimization and fresh creative drops to scale qualified lead volume.",
      },
    ],
    bannerStats: [
      { value: "4.6×", label: "Average paid ROAS", accent: "white" },
      { value: "-41%", label: "Lower cost-per-lead", accent: "amber" },
      { value: "7 Days", label: "First lead flow", accent: "white" },
      { value: "4.9★", label: "Client rating", accent: "red" },
    ],
    testimonial: {
      quote:
        "Brand identity aur Meta ad creatives itne clean aur luxury lagte hain ki hamara cost-per-lead 40% kam ho gaya. Har rupee ka clear ROI report milta hai.",
      name: "Siddharth Tiwari",
      meta: "Apex Fintech · Paid Ads & Creatives",
    },
    ctaHeadlineDark: "Ready to Scale Paid Ads",
    ctaHeadlineRedItalic: "Profitably?",
    ctaSubcopy:
      "Free 15-minute ad account audit, custom funnel plan within 24 hours, 100% ad account ownership.",
    ctaFormTitle: "Fast-Track Your Ad Campaign",
    ctaSelectOptions: [
      "Meta (Instagram & Facebook) Ads",
      "Google Search & Lead Ads",
      "Google + Meta Full Funnel",
      "Ad Creative Production + Testing",
      "Fix Existing Underperforming Ads",
    ],
    ctaButtonText: "Request Free Ad Audit",
    tools: ["Google Ads", "Meta Ads Manager", "Conversions API", "GA4", "Tag Manager"],
    faqs: [
      {
        q: "How quickly do paid ads start generating leads?",
        a: "Most Google Search and Meta Lead campaigns start generating qualified inquiries within the first 5 to 10 days of launch.",
      },
      {
        q: "Do you also create the video and graphic ads?",
        a: "Yes. Our in-house video editors and graphic designers produce testable ad creatives so you never rely on weak stock ads.",
      },
      {
        q: "Do we pay Google and Meta directly?",
        a: "Yes, 100%. Your ad account stays under your ownership with complete billing transparency.",
      },
      {
        q: "Can you audit and fix our existing campaigns?",
        a: "Yes. We start with a free audit to pinpoint wasted keywords, weak creatives, and broken tracking.",
      },
    ],
    seoTitle: "Google & Meta Paid Ads (PPC) Agency | Yash Digital Agency",
    seoDescription:
      "ROI-focused Google Ads and Meta PPC campaigns engineered for lowest cost-per-lead and predictable scaling by Yash Digital Agency.",
    keywords: [
      "Google Ads Agency",
      "Meta Ads Management",
      "Performance Marketing PPC",
      "Lead Generation Ads",
    ],
  },
  {
    slug: "social-media-management",
    wheelNum: 4,
    wheelLine1: "Social Media",
    wheelLine2: "Management",
    wheelColor: "#EA580C",
    badge: "ORGANIC DISTRIBUTION & BRAND AUTHORITY",
    headlineDark: "Turn Followers Into",
    headlineRedItalic: "& Booked Client Calls",
    shortTitle: "End-to-End Social Media Growth",
    wheelDesc:
      "Viral hook scripting, daily multi-platform scheduling, and inbound client lead funnels.",
    heroDescription:
      "runs your complete social media engine—from niche positioning and viral hook scripting to daily Instagram, YouTube, and LinkedIn publishing that builds authority on autopilot.",
    primaryCta: "Get Free Profile Audit",
    secondaryCta: "See Growth System",
    image: "/social.png",
    alt: "End-to-end social media management and growth by Yash Digital",
    topStatValue: "+45K",
    topStatLabel: "targeted followers",
    bottomStatValue: "120+",
    bottomStatLabel: "inbound discovery calls",
    turnaround: "Monthly Growth Retainer",
    deliverablesEyebrow: "WHAT WE MANAGE",
    deliverablesHeading:
      "Every Social Growth Lever Your Brand Needs, Done For You",
    deliverables: [
      {
        title: "Monthly Content Strategy",
        desc: "Structured 3-pillar mix of reach Reels, authority carousels, and direct conversion posts.",
        tag: "90-Day Roadmap",
      },
      {
        title: "Viral Hook & Script Bank",
        desc: "Research-backed scripts in your brand voice so filming takes under 2 hours a month.",
        tag: "Save 15+ Hrs/Wk",
      },
      {
        title: "4K Reels & Carousel Kits",
        desc: "High-retention video edits and clean educational carousels produced in-house.",
        tag: "Full Production",
      },
      {
        title: "Multi-Platform Publishing",
        desc: "Consistent daily scheduling across Instagram, YouTube Shorts, LinkedIn, and Facebook.",
        tag: "100% Consistency",
      },
      {
        title: "Bio & DM-to-Lead Funnels",
        desc: "Optimized highlights, bio links, and keyword DM triggers converting viewers into calls.",
        tag: "Inbound Pipeline",
      },
      {
        title: "Monthly Retention Reports",
        desc: "Clear reach, watch-time, and lead analytics to double down on top-performing topics.",
        tag: "Data-Driven",
      },
    ],
    caseStudies: [
      {
        tag: "SOCIAL GROWTH",
        title: "90-Day Organic Instagram & LinkedIn Engine",
        result: "+45K followers",
        desc: "Viral hook scripting and daily publishing drove 120+ inbound discovery calls for a B2B founder.",
        image: "/social.png",
      },
      {
        tag: "REELS ENGINE",
        title: "High-Retention Creator & D2C Brand Scale",
        result: "4.2M+ organic views",
        desc: "Consistent 4K Reels and carousel systems boosted profile visits and bio-link clicks 3.5×.",
        image: "/vedio.png",
      },
      {
        tag: "BRAND AUTHORITY",
        title: "Complete Visual Grid & Carousel Overhaul",
        result: "3.4× engagement",
        desc: "Cohesive typography and conversion-focused highlights turned passive scrollers into inquiries.",
        image: "/graphic.png",
      },
    ],
    processHeading: "From Random Posting to Inbound Pipeline in 4 Steps",
    process: [
      {
        title: "Profile & Niche Audit",
        desc: "We overhaul your bio, highlights, visual grid, and competitor content benchmarks.",
      },
      {
        title: "Hook Bank & Scripting",
        desc: "Delivering a monthly script sheet with exact 3-second hooks, talking points, and CTAs.",
      },
      {
        title: "Edit, Design & Schedule",
        desc: "Producing 4K Reels, carousels, and captions—published cleanly at peak windows.",
      },
      {
        title: "Analyze & Compound",
        desc: "Reviewing retention graphs and DM leads monthly to sharpen next month's calendar.",
      },
    ],
    bannerStats: [
      { value: "+45K", label: "Targeted followers", accent: "white" },
      { value: "120+", label: "Inbound client calls", accent: "amber" },
      { value: "100%", label: "Posting consistency", accent: "white" },
      { value: "4.9★", label: "Client rating", accent: "red" },
    ],
    testimonial: {
      quote:
        "Scripting se lekar daily posting aur analytics tak sab kuch smooth chalta hai. Ab humein content ki tension nahi rehti aur har hafte inbound client calls aati hain.",
      name: "Vikram Malhotra",
      meta: "Prime Media House · Social Media Management",
    },
    ctaHeadlineDark: "Ready to Turn Social Into",
    ctaHeadlineRedItalic: "Inbound Leads?",
    ctaSubcopy:
      "Free 15-minute profile audit, custom 30-day content plan within 24 hours, 100% asset ownership.",
    ctaFormTitle: "Fast-Track Your Social Growth",
    ctaSelectOptions: [
      "Full Instagram & YouTube Management",
      "Founder Personal Brand Scaling",
      "Content Strategy & Viral Scripting",
      "Reels + Carousel Monthly Pack",
      "Complete Social + Paid Ads Retainer",
    ],
    ctaButtonText: "Request Free Profile Audit",
    tools: ["Instagram", "YouTube Shorts", "LinkedIn", "Hook Frameworks", "DM Funnels"],
    faqs: [
      {
        q: "How much time do I need to spend filming each month?",
        a: "With our pre-written scripts and hook bank, most founders record an entire month of content in just 2 to 3 hours.",
      },
      {
        q: "Are video editing and graphic carousels included?",
        a: "Yes. Our retainers combine strategy, scripting, 4K video editing, carousel design, and full publishing under one roof.",
      },
      {
        q: "Which platforms do you manage?",
        a: "We manage Instagram, YouTube, LinkedIn, and Facebook—repurposing winning content cleanly across platforms.",
      },
      {
        q: "Do you focus on real business leads or just views?",
        a: "Both. Reach content brings new eyeballs while authority and proof content drives them straight into your WhatsApp or booking funnel.",
      },
    ],
    seoTitle: "Social Media Management & Organic Growth | Yash Digital Agency",
    seoDescription:
      "End-to-end Instagram, YouTube, and LinkedIn management with viral scripting, 4K Reels, and inbound lead funnels by Yash Digital Agency.",
    keywords: [
      "Social Media Management Agency",
      "Instagram Growth Agency",
      "Content Strategy & Scripting",
      "Personal Brand Marketing",
    ],
  },
  {
    slug: "video-editing-reels",
    wheelNum: 5,
    wheelLine1: "Video Editing",
    wheelLine2: "& Reels",
    wheelColor: "#EAB308",
    badge: "VIDEO EDITING & MOTION GRAPHICS",
    headlineDark: "Videos That Hold Attention",
    headlineRedItalic: "& Drive Growth",
    shortTitle: "High-Retention Video Editing",
    wheelDesc:
      "Scroll-stopping Instagram Reels, YouTube documentaries, and sound-designed ad edits.",
    heroDescription:
      "edits Instagram Reels, YouTube long-form, and video ads with sharp hooks, sound design, and motion graphics—so viewers stay and brands grow.",
    primaryCta: "Get a Free Video Audit",
    secondaryCta: "See What We Edit",
    image: "/vedio.png",
    alt: "High-retention 4K video editing, Reels, and motion graphics by Yash Digital",
    topStatValue: "4.2M+",
    topStatLabel: "organic views",
    bottomStatValue: "72%",
    bottomStatLabel: "average retention",
    turnaround: "24–48 Hours",
    deliverablesEyebrow: "WHAT WE EDIT",
    deliverablesHeading:
      "Every Format Your Brand Needs, Edited to Perform",
    deliverables: [
      {
        title: "Instagram Reels & Shorts",
        desc: "Scroll-stopping hooks, fast cuts, captions, and sound design built for maximum retention.",
        tag: "72% average retention",
      },
      {
        title: "YouTube Long-form",
        desc: "Documentary-style storytelling, pacing, B-roll, and chapters that keep watch time high.",
        tag: "Episodes & documentaries",
      },
      {
        title: "Motion Graphics",
        desc: "Animated titles, lower-thirds, explainers, and logo animations in a crisp studio look.",
        tag: "After Effects",
      },
      {
        title: "Video Ads & UGC",
        desc: "Direct-response edits with multiple 3-second hook variations tested for performance.",
        tag: "4.6× paid ROAS",
      },
      {
        title: "Brand & Corporate Videos",
        desc: "Promotional films, hospital & corporate content, founder stories, and event highlights.",
        tag: "4K Studio Quality",
      },
      {
        title: "Color, Sound & Finishing",
        desc: "DaVinci color grading, clean vocal EQ, layered SFX, subtitles, and multi-ratio exports.",
        tag: "24–48h Turnaround",
      },
    ],
    caseStudies: [
      {
        tag: "VIDEO EDITING",
        title: "High-Retention Reels & YouTube Documentary Engine",
        result: "4.2M+ views",
        desc: "Retention rose from 34% to 72% across 30+ short-form reels and long-form episodes.",
        image: "/vedio.png",
      },
      {
        tag: "VIDEO ADS",
        title: "Direct-Response UGC & Performance Video Ads",
        result: "4.6× ROAS",
        desc: "18 hook variations tested across Meta & YouTube to find and scale the winning creative.",
        image: "/add.png",
      },
      {
        tag: "MOTION GRAPHICS",
        title: "Creator Documentary & Brand Storytelling Series",
        result: "+45K followers",
        desc: "Custom kinetic typography, map animations, and sound design built for a B2B founder brand.",
        image: "/social.png",
      },
    ],
    processHeading: "From Raw Footage to Final Cut in 4 Steps",
    process: [
      {
        title: "Share Your Footage",
        desc: "Send raw clips, brand assets, and references via WhatsApp or Google Drive.",
      },
      {
        title: "Strategy & Rough Cut",
        desc: "We plan the 3-second hook, story, and pacing, then deliver a tight first cut.",
      },
      {
        title: "Polish & Motion",
        desc: "Motion graphics, color grading, sound design, and crisp captions are layered in.",
      },
      {
        title: "Revisions & Delivery",
        desc: "Fast feedback rounds, 4K exports for every platform, and full file ownership.",
      },
    ],
    bannerStats: [
      { value: "72%", label: "Average retention", accent: "white" },
      { value: "4.2M+", label: "Organic views", accent: "amber" },
      { value: "4.6×", label: "Paid ROAS on video ads", accent: "white" },
      { value: "4.9★", label: "Client rating", accent: "red" },
    ],
    testimonial: {
      quote:
        "Inke video editors ne hamare Instagram Reels aur YouTube Shorts ka retention 32% se seedha 70%+ pahuncha diya. Sound design aur pacing bilkul top-tier hai.",
      name: "Rohan Kapoor",
      meta: "Aura D2C · Video Editing",
    },
    ctaHeadlineDark: "Ready to Turn Your Footage Into",
    ctaHeadlineRedItalic: "Growth?",
    ctaSubcopy:
      "Free 15-minute video audit, custom plan within 24 hours, 100% asset ownership.",
    ctaFormTitle: "Fast-Track Your Video Project",
    ctaSelectOptions: [
      "Reels & Shorts Monthly Pack",
      "YouTube Long-Form & Documentaries",
      "Performance Video Ads & UGC",
      "Motion Graphics & Explainers",
      "Brand & Corporate Film Editing",
    ],
    ctaButtonText: "Request Free Video Audit",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Sound FX", "4K Workflow"],
    faqs: [
      {
        q: "How fast do you deliver edited Instagram Reels and Shorts?",
        a: "Short-form Reels and Shorts are delivered within 24 to 48 hours. Long-form YouTube videos take 3 to 5 business days.",
      },
      {
        q: "Can you match our brand's exact editing style?",
        a: "Yes. We customize pacing, fonts, color palette, and motion style to match your brand identity—never generic templates.",
      },
      {
        q: "How many revision rounds are included?",
        a: "Every video includes 2 to 3 structured revision rounds so the final cut hits your exact standard.",
      },
      {
        q: "Do you offer monthly video editing retainers?",
        a: "Yes. Most creators and brands choose a monthly pack (12, 20, or 30+ Reels + long-form edits) for consistent growth.",
      },
    ],
    seoTitle: "High-Retention Video Editing & 4K Reels Agency | Yash Digital",
    seoDescription:
      "Scroll-stopping Instagram Reels, YouTube documentaries, motion graphics, and sound design engineered for 72% retention by Yash Digital Agency.",
    keywords: [
      "Video Editing Agency",
      "Instagram Reels Editing",
      "YouTube Video Editor",
      "Motion Graphics Agency",
    ],
  },
  {
    slug: "graphic-design-branding",
    wheelNum: 6,
    wheelLine1: "Graphic Design",
    wheelLine2: "& Branding",
    wheelColor: "#9333EA",
    badge: "LUXURY BRANDING & VISUAL IDENTITY",
    headlineDark: "Visual Identity That",
    headlineRedItalic: "& Commands Trust",
    shortTitle: "Luxury Visual Identity & Creatives",
    wheelDesc:
      "Custom logos, high-CTR thumbnails, and scroll-stopping Meta ad creatives.",
    heroDescription:
      "crafts unmistakable brand identities, high-CTR YouTube thumbnails, carousel systems, and conversion-focused static ad creatives that elevate authority and lower ad costs.",
    primaryCta: "Get a Free Design Audit",
    secondaryCta: "See What We Design",
    image: "/graphic.png",
    alt: "Luxury graphic design, brand identity, and ad creatives by Yash Digital",
    topStatValue: "3.4×",
    topStatLabel: "higher ad CTR",
    bottomStatValue: "100%",
    bottomStatLabel: "custom brand systems",
    turnaround: "24–72 Hours",
    deliverablesEyebrow: "WHAT WE DESIGN",
    deliverablesHeading:
      "Every Visual Asset Your Brand Needs, Crafted to Convert",
    deliverables: [
      {
        title: "Brand Identity & Logos",
        desc: "Memorable logo marks, color palettes, typography hierarchies, and full brand guidelines.",
        tag: "Zero Templates",
      },
      {
        title: "High-CTR YouTube Thumbnails",
        desc: "Psychology-driven compositions engineered to win the click in crowded feeds.",
        tag: "Click-Tested",
      },
      {
        title: "Meta & Google Ad Creatives",
        desc: "Clean, high-contrast direct-response static ads that pass the 1.5-second glance test.",
        tag: "3.4× Higher CTR",
      },
      {
        title: "Instagram Carousels & Kits",
        desc: "Cohesive educational carousels and highlight covers that make your profile look flagship-tier.",
        tag: "Social Authority",
      },
      {
        title: "Pitch Decks & Profiles",
        desc: "Executive investor decks, company profiles, and sales collateral built to close deals.",
        tag: "High-Ticket Ready",
      },
      {
        title: "UI/UX & Packaging Design",
        desc: "Clean Figma web layouts and print-ready packaging with editable source file handover.",
        tag: "Figma & Vector",
      },
    ],
    caseStudies: [
      {
        tag: "BRANDING + ADS",
        title: "Complete Brand Identity & High-CTR Ad Creatives",
        result: "3.4× higher CTR",
        desc: "Redesigned visual identity and Meta ad creatives for a D2C brand, cutting CPA by 41%.",
        image: "/graphic.png",
      },
      {
        tag: "THUMBNAIL SYSTEM",
        title: "YouTube Channel Rebrand & Click-Rate System",
        result: "11.4% avg CTR",
        desc: "Consistent high-contrast thumbnail framework doubled organic browse-feature impressions.",
        image: "/vedio.png",
      },
      {
        tag: "UI/UX DESIGN",
        title: "Modern SaaS & Agency Web Design System",
        result: "2.6× lead rate",
        desc: "Clean typography, trust hierarchy, and mobile-first layouts built for effortless conversions.",
        image: "/software.png",
      },
    ],
    processHeading: "From Brief to Flagship Brand Assets in 4 Steps",
    process: [
      {
        title: "Brand Discovery",
        desc: "Understanding your positioning, audience, and the exact authority you want to command.",
      },
      {
        title: "Visual Direction",
        desc: "Exploring typography, color contrast, and layout concepts tailored to your niche.",
      },
      {
        title: "Craft & Polish",
        desc: "Refining spacing, hierarchy, and visual balance across mobile and desktop previews.",
      },
      {
        title: "Source File Handover",
        desc: "Delivering print-ready, web-optimized exports plus editable Figma/vector source files.",
      },
    ],
    bannerStats: [
      { value: "3.4×", label: "Higher ad CTR", accent: "white" },
      { value: "-41%", label: "Lower ad CPA", accent: "amber" },
      { value: "24–48h", label: "Creative turnaround", accent: "white" },
      { value: "4.9★", label: "Client rating", accent: "red" },
    ],
    testimonial: {
      quote:
        "Brand identity aur Meta ad creatives itne clean aur luxury lagte hain ki hamara cost-per-lead 40% kam ho gaya. Zero generic templates, har design custom hai.",
      name: "Siddharth Tiwari",
      meta: "Apex Fintech · Graphic Designing & Ads",
    },
    ctaHeadlineDark: "Ready to Make Your Brand Look",
    ctaHeadlineRedItalic: "Unmistakable?",
    ctaSubcopy:
      "Free 15-minute visual audit, custom design plan within 24 hours, 100% source file ownership.",
    ctaFormTitle: "Fast-Track Your Design Project",
    ctaSelectOptions: [
      "Complete Brand Identity & Logo",
      "Meta & Google Ad Creative Batch",
      "High-CTR YouTube Thumbnails",
      "Instagram Carousels & Social Kit",
      "UI/UX Design & Pitch Deck",
    ],
    ctaButtonText: "Request Free Design Audit",
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Brand Systems", "UI/UX"],
    faqs: [
      {
        q: "Do I receive editable source files along with PNG/JPG exports?",
        a: "Yes. You get all web-ready and print-ready exports plus editable source files (Figma, AI, PSD, or SVG).",
      },
      {
        q: "Can you refresh our existing brand without losing recognition?",
        a: "Yes. We specialize in modern brand refreshes that elevate your authority while keeping your core equity intact.",
      },
      {
        q: "Do you offer monthly graphic design retainers?",
        a: "Yes. Our monthly retainers cover ongoing Meta ad creatives, carousels, and thumbnails with 24–48h turnaround.",
      },
      {
        q: "How fast are thumbnails and ad batches delivered?",
        a: "Thumbnails and static ad creative batches are typically delivered within 24 to 48 hours.",
      },
    ],
    seoTitle: "Luxury Graphic Designing & Brand Identity | Yash Digital Agency",
    seoDescription:
      "Custom brand identities, high-CTR YouTube thumbnails, Meta ad creatives, and UI/UX systems engineered by Yash Digital Agency.",
    keywords: [
      "Graphic Designing Agency",
      "Brand Identity Design",
      "High CTR Ad Creatives",
      "YouTube Thumbnail Design",
    ],
  },
  {
    slug: "motion-ad-creatives",
    wheelNum: 7,
    wheelLine1: "Motion &",
    wheelLine2: "Ad Creatives",
    wheelColor: "#14B8A6",
    badge: "MOTION GRAPHICS & COMMERCIAL CREATIVES",
    headlineDark: "Motion Creatives That",
    headlineRedItalic: "& Multiply Conversions",
    shortTitle: "Motion Graphics & Commercial Edits",
    wheelDesc:
      "Kinetic typography, product promos, and direct-response creative kits that boost CTR.",
    heroDescription:
      "produces high-impact motion graphics, SaaS product explainers, kinetic typography promos, and testable ad creative kits engineered to stop scrollers and lift conversion rates.",
    primaryCta: "Request Creative Audit",
    secondaryCta: "See Motion Formats",
    image: "/vedio.png",
    alt: "Motion graphics, product promos, and commercial ad creatives by Yash Digital",
    topStatValue: "3.8×",
    topStatLabel: "thumb-stop rate",
    bottomStatValue: "18+",
    bottomStatLabel: "testable ad hooks",
    turnaround: "2–4 Business Days",
    deliverablesEyebrow: "WHAT WE ANIMATE",
    deliverablesHeading:
      "Every Motion Format Your Campaigns Need, Built to Stop the Scroll",
    deliverables: [
      {
        title: "Product & SaaS Explainers",
        desc: "Sleek UI animations and feature walkthroughs that make complex products instantly clear.",
        tag: "Launch Ready",
      },
      {
        title: "Kinetic Typography Promos",
        desc: "Bold, rhythmic text-driven commercial edits built for silent-autoplay social feeds.",
        tag: "3.8× Thumb-Stop",
      },
      {
        title: "Multi-Hook Ad Creative Kits",
        desc: "Modular ad variations (3 hooks × 2 bodies × 2 CTAs) ready for rapid Meta & YouTube scaling.",
        tag: "A/B Testable",
      },
      {
        title: "Logo Reveals & Stingers",
        desc: "Clean, executive motion intros and lower-thirds for YouTube, podcasts, and pitch videos.",
        tag: "After Effects",
      },
      {
        title: "Animated Social Stories",
        desc: "High-contrast motion stories and launch announcements that outperform static banners.",
        tag: "Higher CTR",
      },
      {
        title: "Multi-Ratio Ad Exports",
        desc: "Delivered cleanly in 9:16 (Reels/Shorts), 1:1 (Feed), and 16:9 (YouTube) formats.",
        tag: "All Platforms",
      },
    ],
    caseStudies: [
      {
        tag: "MOTION ADS",
        title: "Multi-Hook Kinetic Ad Kit for Fintech Startup",
        result: "4.6× paid ROAS",
        desc: "18 modular motion hooks tested across Meta feeds cut CPA and scaled monthly spend.",
        image: "/add.png",
      },
      {
        tag: "PRODUCT PROMO",
        title: "SaaS UI Walkthrough & Launch Teaser Film",
        result: "3.8× thumb-stop",
        desc: "Crisp After Effects UI animations boosted landing page demo bookings within 2 weeks.",
        image: "/software.png",
      },
      {
        tag: "BRAND MOTION",
        title: "Animated Social Launch & Reel Identity System",
        result: "4.2M+ views",
        desc: "Custom animated lower-thirds, captions, and transitions driving 72% average watch time.",
        image: "/vedio.png",
      },
    ],
    processHeading: "From Script to Multi-Ratio Motion Kit in 4 Steps",
    process: [
      {
        title: "Hook & Offer Mapping",
        desc: "Defining core pain points, visual proof, and 3-second scroll-stop angles.",
      },
      {
        title: "Storyboard & Styleframes",
        desc: "Locking in typography, brand palette, and key visual frames before animation.",
      },
      {
        title: "Animation & Sound FX",
        desc: "Smooth After Effects keyframe motion, UI highlights, and punchy sound design.",
      },
      {
        title: "Multi-Ratio Delivery",
        desc: "Exporting ad-ready 9:16, 1:1, and 16:9 variations ready to upload and scale.",
      },
    ],
    bannerStats: [
      { value: "3.8×", label: "Thumb-stop rate", accent: "white" },
      { value: "4.6×", label: "Campaign ROAS", accent: "amber" },
      { value: "18+", label: "Testable ad hooks", accent: "white" },
      { value: "4.9★", label: "Client rating", accent: "red" },
    ],
    testimonial: {
      quote:
        "Kinetic typography aur multi-hook video ads ki wajah se hamare Meta campaigns ka thumb-stop rate aur ROAS dono jump kar gaye. Fast turnaround aur zero fluff.",
      name: "Rohan Kapoor",
      meta: "Aura D2C · Motion & Ad Creatives",
    },
    ctaHeadlineDark: "Ready to Upgrade Your",
    ctaHeadlineRedItalic: "Ad Creatives?",
    ctaSubcopy:
      "Free 15-minute creative audit, custom motion plan within 24 hours, 100% project file ownership.",
    ctaFormTitle: "Fast-Track Your Motion Project",
    ctaSelectOptions: [
      "Multi-Hook Performance Ad Kit",
      "SaaS / Product Motion Explainer",
      "Kinetic Typography Promo",
      "Logo Reveal & Brand Motion Pack",
      "Animated Social Stories & Banners",
    ],
    ctaButtonText: "Request Free Creative Audit",
    tools: ["After Effects", "Premiere Pro", "Figma", "Kinetic Type", "Sound Design"],
    faqs: [
      {
        q: "What is the difference between Video Editing and Motion & Ad Creatives?",
        a: "Video Editing transforms filmed footage (Reels/YouTube), whereas Motion & Ad Creatives builds animated product promos, UI explainers, and testable commercial ad kits.",
      },
      {
        q: "Do you provide multiple hook variations for A/B testing?",
        a: "Yes. We deliver multiple 3-second opening hooks so your paid campaigns can test and scale the highest-converting angle.",
      },
      {
        q: "Can you animate our website or app UI for a product launch?",
        a: "Absolutely. We create crisp UI motion walkthroughs tailored for SaaS launches, landing pages, and pitch decks.",
      },
      {
        q: "Are exports delivered in both vertical and horizontal ratios?",
        a: "Yes. Every kit includes 9:16 vertical, 1:1 square, and 16:9 widescreen exports.",
      },
    ],
    seoTitle: "Motion Graphics & Performance Ad Creatives | Yash Digital Agency",
    seoDescription:
      "High-converting motion graphics, SaaS product promos, kinetic typography, and testable ad creative kits by Yash Digital Agency.",
    keywords: [
      "Motion Graphics Agency",
      "Performance Ad Creatives",
      "SaaS Product Promo Video",
      "Kinetic Typography Ads",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((item) => item.slug === slug);
}