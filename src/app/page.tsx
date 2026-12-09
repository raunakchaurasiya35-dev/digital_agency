import type { Metadata } from "next";
import AgencyJsonLd from "@/components/seo/JsonLd";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import OurWorksSection from "@/components/home/OurWorksSection";
import TestimonialsTrustSection from "@/components/home/TestimonialsTrustSection";
import FaqSection from "@/components/home/FaqSection";
import CtaSection from "@/components/home/CtaSection";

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

export default function HomePage() {
  return (
    <>
      <AgencyJsonLd />
      <HeroSection />
      <ServicesSection />
      <OurWorksSection />
      <TestimonialsTrustSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}