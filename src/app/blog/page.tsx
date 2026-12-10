import type { Metadata } from "next";
import BlogClient from "@/components/blog/BlogClient";
import { blogPosts } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Blog & Growth Playbooks | Yash Digital Agency",
  description:
    "Read actionable playbooks from Yash Digital Agency on high-retention Instagram Reels editing, 100% Technical SEO & AEO, custom Next.js web development, graphic design, and paid ads.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Digital Growth Playbooks — Yash Digital Agency",
    description:
      "Proven video editing, Next.js engineering, Technical SEO, and social media growth guides by Yash Tripathi and team.",
    type: "website",
    url: "/blog",
  },
};

export default function BlogPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com";

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${siteUrl}/blog`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Yash Digital Agency Blog",
      url: `${siteUrl}/blog`,
      publisher: {
        "@type": "Organization",
        name: "Yash Digital Agency",
      },
      blogPost: blogPosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedISO,
        url: `${siteUrl}/blog/${post.slug}`,
        author: {
          "@type": "Person",
          name: post.author,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BlogClient />
    </>
  );
}