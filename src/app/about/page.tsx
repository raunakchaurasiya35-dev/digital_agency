import type { Metadata } from "next";
import AboutClient from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About Us | Full-Service Video, Software & SEO Agency",
  description:
    "Discover Yash Digital Agency — a full-stack creative and engineering team specializing in high-retention video editing, luxury graphic design, Next.js software development, and 100% Technical SEO.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Yash Digital | We Build Digital Growth Engines",
    description:
      "Learn how Yash Digital combines video editing, graphic designing, Next.js software engineering, and Technical SEO to scale modern brands.",
    type: "website",
  },
};

export default function AboutPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Yash Digital Agency",
    url: `${siteUrl}/about`,
    description:
      "Full-service digital marketing agency specializing in video editing, graphic designing, custom software development, social media management, and Technical SEO.",
    mainEntity: {
      "@type": "Organization",
      name: "Yash Digital Agency",
      url: siteUrl,
      telephone: "+91-98765-43210",
      sameAs: [
        "https://instagram.com",
        "https://youtube.com",
        "https://linkedin.com",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutClient />
    </>
  );
}