import type { Metadata } from "next";
import ContactClient from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Yash Digital Agency",
  description:
    "Contact Yash Tripathi at Yash Digital Agency for high-retention video editing, graphic designing, Next.js software development, and 100% Technical SEO. Call +91 88749 84672.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Yash Digital Agency",
    description:
      "Get in touch with Yash Digital for video editing, software development, graphic design, and SEO growth.",
    type: "website",
  },
};

export default function ContactPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Yash Digital Agency",
    url: `${siteUrl}/contact`,
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Yash Digital Agency",
      url: siteUrl,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactClient />
    </>
  );
}