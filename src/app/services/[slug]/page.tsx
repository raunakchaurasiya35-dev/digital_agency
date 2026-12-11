import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import ServiceDetailClient from "@/components/services/ServiceDetailClient";
import {
  getContentRecordBySlug,
  isServiceDetail,
} from "@/lib/content";
import { serializeJsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const record = await getContentRecordBySlug("service", slug);
  const service = record && isServiceDetail(record.data) ? record.data : null;

  if (!service) {
    return { title: "Service Not Found | Yash Digital Agency" };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      type: "website",
      url: `/services/${service.slug}`,
      images: [
        {
          url: service.image,
          width: 1200,
          height: 675,
          alt: service.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  await connection();
  const record = await getContentRecordBySlug("service", slug);
  const service = record && isServiceDetail(record.data) ? record.data : null;

  if (!service) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.shortTitle,
            item: `${siteUrl}/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: service.shortTitle,
        description: service.seoDescription,
        image: `${siteUrl}${service.image}`,
        url: `${siteUrl}/services/${service.slug}`,
        provider: {
          "@type": "Organization",
          name: "Yash Digital Agency",
          url: siteUrl,
          telephone: "+91-8874984672",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <ServiceDetailClient service={service} />
    </>
  );
}