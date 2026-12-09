import type { Metadata } from "next";
import AboutClient from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About Us | Yash Digital Agency",
  description:
    "Meet Yash Tripathi and the Yash Digital Agency team — specialists in high-retention video editing, graphic designing, custom Next.js & MERN software development, and 100% Technical SEO.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Yash Digital Agency — Mission, Vision & Growth Team",
    description:
      "Full-stack creative, video production, software development, and Technical SEO agency built for measurable brand growth.",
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
    mainEntity: {
      "@type": "Organization",
      name: "Yash Digital Agency",
      url: siteUrl,
      founder: {
        "@type": "Person",
        name: "Yash Tripathi",
      },
      telephone: ["+91-8874984672", "+91-6394144248"],
      email: ["yashtripathi638@gmail.com", "vanshtripathi014@gmail.com"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Hari Om Apartment, Ranipur, Railway Colony",
        addressCountry: "IN",
      },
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