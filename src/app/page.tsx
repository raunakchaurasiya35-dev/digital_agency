import type { Metadata } from "next";
import { connection } from "next/server";
import AgencyJsonLd from "@/components/seo/JsonLd";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import OurWorksSection from "@/components/home/OurWorksSection";
import TestimonialsTrustSection from "@/components/home/TestimonialsTrustSection";
import FaqSection from "@/components/home/FaqSection";
import CtaSection from "@/components/home/CtaSection";
import type { PortfolioProject } from "@/data/portfolioProjects";
import type { HomepageStat } from "@/data/siteContent";
import { getContentRecords, isServiceDetail } from "@/lib/content";

export const metadata: Metadata = {
  title:
    "Yash Digital | Video Editing, Graphic Design, Software Development & Digital Marketing",
  description:
    "Full-service digital agency offering high-retention video editing, graphic designing, custom Next.js software development, social media management, and 100% Technical SEO.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yash Digital — Building Bold Digital Experiences",
    description:
      "Video editing, graphic designing, software development, digital marketing, and social media management engineered for real growth.",
    type: "website",
  },
};

export default async function HomePage() {
  await connection();
  const [
    serviceRecords,
    reviewRecords,
    clientRecords,
    faqRecords,
    projectRecords,
    siteContentRecords,
  ] = await Promise.all([
    getContentRecords("service"),
    getContentRecords("review"),
    getContentRecords("client"),
    getContentRecords("faq"),
    getContentRecords("project"),
    getContentRecords("siteContent"),
  ]);
  const services = serviceRecords
    .map((record) => record.data)
    .filter(isServiceDetail);
  const reviews = reviewRecords.flatMap(({ id, data }) =>
    typeof data.name === "string" &&
    typeof data.quote === "string" &&
    typeof data.role === "string" &&
    typeof data.service === "string"
      ? [{
          id,
          name: data.name,
          role: data.role,
          service: data.service,
          result: typeof data.result === "string" ? data.result : "",
          quote: data.quote,
          initials: typeof data.initials === "string" ? data.initials : data.name.slice(0, 2).toUpperCase(),
        }]
      : [],
  );
  const clients = clientRecords.flatMap(({ data }) =>
    typeof data.name === "string" && typeof data.industry === "string"
      ? [{ name: data.name, sub: data.industry }]
      : [],
  );
  const faqs = faqRecords.flatMap(({ id, data }) =>
    typeof data.question === "string" && typeof data.answer === "string"
      ? [{
          id: typeof data.id === "string" ? data.id : id,
          question: data.question,
          answer: data.answer,
        }]
      : [],
  );
  const projectCategories = [
    "Video Editing",
    "Graphic Designing",
    "Software",
    "Social Media",
  ] as const;
  const projects = projectRecords.flatMap(({ id, slug, data }): PortfolioProject[] => {
    const category = projectCategories.find((item) => item === data.category);
    if (
      typeof data.title !== "string" ||
      typeof data.client !== "string" ||
      typeof data.metric !== "string" ||
      typeof data.description !== "string" ||
      typeof data.image !== "string" ||
      typeof data.alt !== "string" ||
      typeof data.href !== "string" ||
      !Array.isArray(data.tags) ||
      !data.tags.every((tag) => typeof tag === "string") ||
      !category
    ) {
      return [];
    }
    return [{
      id: typeof data.id === "string" ? data.id : id,
      slug,
      title: data.title,
      category,
      client: data.client,
      metric: data.metric,
      description: data.description,
      tags: data.tags,
      image: data.image,
      alt: data.alt,
      href: data.href,
    }];
  });
  const rawStats = siteContentRecords.find(
    (record) => record.data.key === "homeStats",
  )?.data.value;
  const stats: HomepageStat[] = Array.isArray(rawStats)
    ? rawStats.flatMap((item) => {
        if (typeof item !== "object" || item === null || Array.isArray(item)) {
          return [];
        }
        const stat = item as Record<string, unknown>;
        if (
          typeof stat.value !== "string" ||
          typeof stat.suffix !== "string" ||
          typeof stat.badge !== "string" ||
          typeof stat.badgeStyle !== "string" ||
          typeof stat.title !== "string" ||
          typeof stat.subtitle !== "string"
        ) {
          return [];
        }
        return [{
          value: stat.value,
          suffix: stat.suffix,
          badge: stat.badge,
          badgeStyle: stat.badgeStyle,
          title: stat.title,
          subtitle: stat.subtitle,
        }];
      })
    : [];

  return (
    <>
      <AgencyJsonLd />
      <HeroSection servicesData={services} />
      <ServicesSection serviceRecords={services} />
      <OurWorksSection projectRecords={projects} stats={stats} />
      <TestimonialsTrustSection reviews={reviews} clients={clients} />
      <FaqSection faqRecords={faqs} />
      <CtaSection />
    </>
  );
}