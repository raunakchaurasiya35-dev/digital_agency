import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getContentRecords } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com").replace(/\/$/, "");
  const [services, posts] = await Promise.all([
    getContentRecords("service"),
    getContentRecords("blog"),
  ]);
  const fixedRoutes = ["/", "/about", "/services", "/contact", "/blog"];

  return [
    ...fixedRoutes.map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
