import type { Metadata } from "next";
import { connection } from "next/server";
import ContactClient from "@/components/contact/ContactClient";
import { getContactSettings } from "@/lib/content";
import { serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us | Yash Digital Agency",
  description:
    "Contact Yash Tripathi and the Yash Digital Agency team for high-retention video editing, graphic designing, Next.js & MERN software development, and 100% Technical SEO. Call +91 88749 84672.",
  keywords: [
    "Contact Yash Digital Agency",
    "Yash Tripathi Digital Agency",
    "Video Editing Agency Contact",
    "Next.js Web Development Agency",
    "Technical SEO Agency India",
    "Hari Om Apartment Ranipur Railway Colony",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Yash Digital Agency — Start Your Project",
    description:
      "Connect directly with Yash Digital for 4K video editing, branding, custom Next.js software, and 100% Technical SEO. Response within 24 hours.",
    type: "website",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Yash Digital Agency",
    description:
      "Speak directly with Yash Tripathi (+91 88749 84672) for video editing, graphic design, custom software, and SEO growth.",
  },
};

export default async function ContactPage() {
  await connection();
  const settings = await getContactSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";
  const telephone = settings.phones.map((phone) => phone.replace(/[^\d+]/g, ""));

  const structuredData = [
    {
      "@context": "https://schema.org",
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
          name: "Contact Us",
          item: `${siteUrl}/contact`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact Yash Digital Agency",
      url: `${siteUrl}/contact`,
      description:
        "Direct phone, WhatsApp, email, office location, and project inquiry form for Yash Digital Agency.",
      mainEntity: {
        "@type": "LocalBusiness",
        name: "Yash Digital Agency",
        url: siteUrl,
        founder: {
          "@type": "Person",
          name: "Yash Tripathi",
        },
        telephone,
        email: settings.emails,
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        contactPoint: telephone.map((phone, index) => ({
            "@type": "ContactPoint",
            telephone: phone,
            contactType: index === 0 ? "sales" : "customer support",
            availableLanguage: ["English", "Hindi"],
          })),
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <ContactClient settings={settings} />
    </>
  );
}