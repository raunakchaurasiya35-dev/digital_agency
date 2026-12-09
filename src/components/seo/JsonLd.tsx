export default function AgencyJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";

  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Yash Digital Agency",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description:
      "Full-service digital marketing agency specializing in high-retention video editing, custom software development, and ROI-driven SEO & digital marketing.",
    telephone: "+91-98765-43210",
    priceRange: "$$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "50",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Agency Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video Editing & Motion Graphics",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Software & Web Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Marketing & Technical SEO",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}