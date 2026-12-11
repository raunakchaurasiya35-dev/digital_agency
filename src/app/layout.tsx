import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yashdigital.com"),
  title: {
    default: "Yash Digital | Video Editing, Software Development & SEO Agency",
    template: "%s | Yash Digital",
  },
  description:
    "Yash Digital is a full-service creative and engineering agency delivering high-retention video editing, graphic designing, custom Next.js software, and 100% Technical SEO.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.className} antialiased bg-[#F8FAFC] text-[#0F172A]`}
      >
        <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC]" />}>
          <SiteChrome>
            <Suspense fallback={<div className="min-h-[40vh] bg-[#F8FAFC]" />}>
              {children}
            </Suspense>
          </SiteChrome>
        </Suspense>
      </body>
    </html>
  );
}