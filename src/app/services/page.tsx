import type { Metadata } from "next";
import ServicesPageClient from "@/components/services/ServicesPageClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";

export const metadata: Metadata = {
  title:
    "Services | Video Editing, Graphic Design, Next.js Software & Technical SEO",
  description:
    "Explore category-wise digital agency services by Yash Digital: high-retention 4K video editing, luxury graphic designing, custom Next.js & MERN software development, 100% Technical SEO & AEO, Google & Meta Ads, and social media management.",
  keywords: [
    "Video Editing Agency",
    "Instagram Reels Editing",
    "Graphic Designing & Branding",
    "Next.js Web Development",
    "MERN Stack Software Development",
    "Technical SEO Agency",
    "AI Search Optimization AEO",
    "Google and Meta Ads Management",
    "Social Media Management",
    "Yash Digital Agency",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services — Yash Digital Agency",
    description:
      "Full-stack creative, 4K video production, custom Next.js software engineering, 100% Technical SEO, paid ads, and social media management.",
    type: "website",
    url: "/services",
    images: [
      {
        url: "/vedio.png",
        width: 1200,
        height: 675,
        alt: "Yash Digital Agency — Video Editing, Software Development & Technical SEO Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Yash Digital Agency",
    description:
      "Video Editing, Graphic Design, Custom Next.js Software, 100% Technical SEO & Social Media Management under one roof.",
    images: ["/vedio.png"],
  },
};

export default function ServicesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Yash Digital Agency",
        url: siteUrl,
        founder: [
          { "@type": "Person", name: "Yash Tripathi" },
          { "@type": "Person", name: "Vansh Tripathi" },
        ],
        telephone: ["+91-8874984672", "+91-6394144248"],
        email: ["yashtripathi638@gmail.com", "vanshtripathi014@gmail.com"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Hari Om Apartment, Ranipur, Railway Colony",
          addressCountry: "IN",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteUrl}/services`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Yash Digital Agency Services",
        url: `${siteUrl}/services`,
        description:
          "Category-wise creative production, full-stack software engineering, and performance marketing services by Yash Digital Agency.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            {
              "@type": "Service",
              position: 1,
              serviceType: "Creative & Production",
              name: "High-Retention Video Editing & Motion Graphics",
              url: `${siteUrl}/services#video-editing`,
              image: `${siteUrl}/vedio.png`,
              provider: { "@id": `${siteUrl}/#organization` },
              description:
                "4K Instagram Reels, YouTube documentaries, kinetic typography, sound design, and high-ROAS video ads.",
            },
            {
              "@type": "Service",
              position: 2,
              serviceType: "Creative & Production",
              name: "Luxury Graphic Designing & Brand Identity",
              url: `${siteUrl}/services#graphic-designing`,
              image: `${siteUrl}/graphic.png`,
              provider: { "@id": `${siteUrl}/#organization` },
              description:
                "Custom brand identity systems, high-CTR YouTube thumbnails, Meta & Google ad creatives, and UI/UX design.",
            },
            {
              "@type": "Service",
              position: 3,
              serviceType: "Engineering & Web Systems",
              name: "Custom Software & Next.js Web Development",
              url: `${siteUrl}/services#software-development`,
              image: `${siteUrl}/software.png`,
              provider: { "@id": `${siteUrl}/#organization` },
              description:
                "SEO-native Next.js websites, full-stack MERN applications, custom CRM/admin dashboards, and e-commerce platforms.",
            },
            {
              "@type": "Service",
              position: 4,
              serviceType: "Growth, Search & Social",
              name: "100% Technical SEO & AI Search (AEO)",
              url: `${siteUrl}/services#digital-marketing`,
              image: `${siteUrl}/seo.png`,
              provider: { "@id": `${siteUrl}/#organization` },
              description:
                "On-Page SEO, JSON-LD structured schema, programmatic & local SEO, and AI Overview optimization.",
            },
            {
              "@type": "Service",
              position: 5,
              serviceType: "Growth, Search & Social",
              name: "Google & Meta Performance Ads (PPC)",
              url: `${siteUrl}/services#paid-advertising`,
              image: `${siteUrl}/add.png`,
              provider: { "@id": `${siteUrl}/#organization` },
              description:
                "ROI-focused Meta and Google Search ad funnels engineered for lowest cost-per-lead and transparent tracking.",
            },
            {
              "@type": "Service",
              position: 6,
              serviceType: "Growth, Search & Social",
              name: "End-to-End Social Media Management",
              url: `${siteUrl}/services#social-media-management`,
              image: `${siteUrl}/social.png`,
              provider: { "@id": `${siteUrl}/#organization` },
              description:
                "Viral hook scripting, monthly content calendars, daily multi-platform publishing, and inbound DM lead funnels.",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can I combine Video Editing, Website Development, and SEO in one package?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Most clients choose a unified Monthly Growth Retainer combining high-retention video editing, graphic creatives, Next.js maintenance, and 100% Technical SEO under one dedicated team.",
            },
          },
          {
            "@type": "Question",
            name: "How fast do you deliver video editing and graphic design assets?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Short-form Reels, Shorts, and static ad creatives are delivered within 24 to 48 hours. Long-form YouTube documentaries and full brand identities take 3 to 5 business days.",
            },
          },
          {
            "@type": "Question",
            name: "Are all websites built by Yash Digital mobile-friendly and 100% SEO-ready?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Every website ships mobile-first on Next.js with 95+ Core Web Vitals, clean semantic HTML, dynamic metadata, JSON-LD schema, and automated XML sitemaps.",
            },
          },
          {
            "@type": "Question",
            name: "Do I retain 100% ownership of the code, designs, and ad accounts?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You keep complete ownership of your GitHub repositories, domains, MongoDB databases, brand source files, and ad accounts with zero lock-in.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ServicesPageClient />
    </>
  );
}