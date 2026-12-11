export type PortfolioCategory =
  | "Video Editing"
  | "Graphic Designing"
  | "Software"
  | "Social Media";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: PortfolioCategory;
  client: string;
  metric: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  href: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "viral-reels-documentary",
    slug: "viral-reels-documentary",
    title: "High-Retention Reels & YouTube Documentary Engine",
    category: "Video Editing",
    client: "D2C Tech & Creator Brand",
    metric: "4.2M+ Organic Views",
    description:
      "Cinematic pacing, custom motion graphics, and sound-designed hooks that boosted average viewer retention from 34% to 72% across 30+ short-form reels and long-form YouTube episodes.",
    tags: ["Motion Graphics", "Sound Design", "Color Grading"],
    image: "/vedio.png",
    alt: "High-retention video editing and motion graphics case study by Yash Digital",
    href: "/contact",
  },
  {
    id: "luxury-brand-identity",
    slug: "luxury-brand-identity",
    title: "Complete Brand Identity & High-CTR Ad Creatives",
    category: "Graphic Designing",
    client: "Premium Lifestyle & E-Commerce",
    metric: "3.4x Higher Ad CTR",
    description:
      "Redesigned the entire visual identity, packaging system, YouTube thumbnails, and Meta performance ad creatives to position the brand in the luxury tier and lower CPA by 41%.",
    tags: ["Brand Identity", "Ad Creatives", "UI/UX Systems"],
    image: "/graphic.png",
    alt: "Luxury graphic designing and branding portfolio work by Yash Digital",
    href: "/contact",
  },
  {
    id: "nextjs-saas-ecommerce",
    slug: "nextjs-saas-ecommerce",
    title: "SEO-Engineered Next.js & MongoDB Platform",
    category: "Software",
    client: "Multi-City Service Enterprise",
    metric: "99/100 Core Web Vitals",
    description:
      "Architected a custom full-stack Next.js and MongoDB web application with programmatic location pages, dynamic XML sitemaps, and JSON-LD schema—driving 280% more organic leads in 90 days.",
    tags: ["Next.js", "MongoDB", "Technical SEO"],
    image: "/seo.png",
    alt: "SEO-engineered Next.js and MongoDB platform by Yash Digital",
    href: "/contact",
  },
  {
    id: "instagram-linkedin-scale",
    slug: "instagram-linkedin-scale",
    title: "90-Day Organic Social Media Growth System",
    category: "Social Media",
    client: "B2B Agency & Founder Brand",
    metric: "+45K Targeted Followers",
    description:
      "End-to-end content calendar, viral hook scripting, carousel production, and daily community management that turned passive scrollers into 120+ inbound discovery calls.",
    tags: ["Content Strategy", "Instagram Growth", "Lead Funnel"],
    image: "/social.png",
    alt: "Organic social media management and growth campaign by Yash Digital",
    href: "/contact",
  },
  {
    id: "performance-video-ads",
    slug: "performance-video-ads",
    title: "Direct-Response UGC & Performance Video Ads",
    category: "Video Editing",
    client: "Fintech & SaaS Startup",
    metric: "4.6x Paid ROAS",
    description:
      "Scripted, edited, and A/B tested 18 hook variations for Meta and YouTube ads with crisp kinetic typography and conversion-focused CTAs that scaled monthly ad spend profitably.",
    tags: ["Performance Ads", "Hook Testing", "Kinetic Type"],
    image: "/add.png",
    alt: "Direct-response performance video ads campaign by Yash Digital",
    href: "/contact",
  },
  {
    id: "custom-crm-dashboard",
    slug: "custom-crm-dashboard",
    title: "Real-Time Client Portal & Analytics Dashboard",
    category: "Software",
    client: "Operations & Logistics Brand",
    metric: "60% Faster Workflows",
    description:
      "Built a role-based MERN stack dashboard with automated lead tracking, invoice generation, and live reporting—eliminating manual spreadsheets for a 40-person team.",
    tags: ["MERN Stack", "Custom Dashboard", "API Integration"],
    image: "/software.png",
    alt: "Custom MERN stack software dashboard developed by Yash Digital",
    href: "/contact",
  },
];
