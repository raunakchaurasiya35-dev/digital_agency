import type { Metadata } from "next";
import ServicesPageClient from "@/components/services/ServicesPageClient";

export const metadata: Metadata = {
  title:
    "Services | Video Editing, Graphic Design, Software Development & Technical SEO",
  description:
    "Explore Yash Digital Agency services: high-retention video editing, luxury graphic designing, custom Next.js & MERN software development, 100% Technical SEO, and social media management.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services — Yash Digital Agency",
    description:
      "Full-service digital agency offering video editing, graphic designing, custom software engineering, digital marketing, and social media management.",
    type: "website",
  },
};

export default function ServicesPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Yash Digital Agency Services",
    url: `${siteUrl}/services`,
    itemListElement: [
      {
        "@type": "Service",
        position: 1,
        name: "High-Retention Video Editing & Reels",
        provider: { "@type": "Organization", name: "Yash Digital Agency" },
      },
      {
        "@type": "Service",
        position: 2,
        name: "Luxury Graphic Designing & Ad Creatives",
        provider: { "@type": "Organization", name: "Yash Digital Agency" },
      },
      {
        "@type": "Service",
        position: 3,
        name: "Custom Software & Next.js Web Development",
        provider: { "@type": "Organization", name: "Yash Digital Agency" },
      },
      {
        "@type": "Service",
        position: 4,
        name: "Digital Marketing & 100% Technical SEO",
        provider: { "@type": "Organization", name: "Yash Digital Agency" },
      },
      {
        "@type": "Service",
        position: 5,
        name: "End-to-End Social Media Management",
        provider: { "@type": "Organization", name: "Yash Digital Agency" },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesPageClient />
    </>
  );
}