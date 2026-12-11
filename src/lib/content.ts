import "server-only";
import { blogPosts } from "@/data/blogPosts";
import type { BlogPost } from "@/data/blogPosts";
import { servicesData, type ServiceDetail } from "@/data/servicesData";
import { portfolioProjects } from "@/data/portfolioProjects";
import { defaultFaqs } from "@/data/faqs";
import { clientBrands, clientReviews } from "@/data/testimonials";
import { connectToDatabase } from "@/lib/db";
import { ContentRecord, ContentSeed, type ContentType } from "@/lib/models";

export type ContactSettings = {
  phones: string[];
  emails: string[];
  address: string;
  whatsappNumber: string;
};

const defaultContactSettings: ContactSettings = {
  phones: ["+91 88749 84672", "+91 63941 44248"],
  emails: ["yashtripathi638@gmail.com", "vanshtripathi014@gmail.com"],
  address: "Hari Om Apartment, Ranipur, Railway Colony",
  whatsappNumber: "918874984672",
};

const seedData: Partial<Record<ContentType, Array<Record<string, unknown>>>> = {
  service: servicesData.map((service) => ({ ...service })),
  blog: blogPosts.map((post) => ({ ...post })),
  review: clientReviews.map((review) => ({ ...review })),
  client: clientBrands.map((client) => ({ name: client.name, industry: client.industry })),
  project: portfolioProjects.map((project) => ({ ...project })),
  faq: defaultFaqs.map((faq) => ({ ...faq })),
  siteContent: [{
    key: "contact",
    title: "Contact details",
    value: defaultContactSettings,
  }, {
    key: "homeStats",
    title: "Homepage performance stats",
    value: [
      { title: "Brands & Creators Scaled", value: "150", suffix: "+", badge: "+140% YoY", subtitle: "Across India & Global Markets", badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
      { title: "Organic & Paid Views", value: "10M", suffix: "+", badge: "72% Retention", subtitle: "High-Retention Reels & Video Ads", badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
      { title: "Next.js Speed Benchmark", value: "99", suffix: "/100", badge: "Core Web Vitals", subtitle: "100% On-Page & Technical SEO", badgeStyle: "bg-red-50 text-[#EF2326] border-red-200/80" },
      { title: "Client Satisfaction Rating", value: "4.9", suffix: "★", badge: "96% Retention", subtitle: "Transparent Weekly ROI Reporting", badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80" },
    ],
  }],
};

export type PublicContentRecord = {
  id: string;
  type: ContentType;
  slug: string;
  data: Record<string, unknown>;
  published: boolean;
};

export function isBlogPost(
  data: Record<string, unknown>,
): data is Record<string, unknown> & BlogPost {
  return (
    typeof data.slug === "string" &&
    typeof data.title === "string" &&
    typeof data.excerpt === "string" &&
    typeof data.category === "string" &&
    typeof data.readTime === "string" &&
    typeof data.publishedISO === "string" &&
    typeof data.author === "string" &&
    typeof data.authorRole === "string" &&
    typeof data.authorInitials === "string" &&
    typeof data.image === "string" &&
    typeof data.alt === "string" &&
    Array.isArray(data.tags) &&
    Array.isArray(data.sections) &&
    data.sections.every(
      (section) =>
        typeof section === "object" &&
        section !== null &&
        "id" in section &&
        typeof section.id === "string" &&
        "heading" in section &&
        typeof section.heading === "string" &&
        "paragraphs" in section &&
        Array.isArray(section.paragraphs),
    )
  );
}

export function isServiceDetail(
  data: Record<string, unknown>,
): data is Record<string, unknown> & ServiceDetail {
  return (
    typeof data.slug === "string" &&
    typeof data.shortTitle === "string" &&
    typeof data.heroDescription === "string" &&
    typeof data.wheelDesc === "string" &&
    typeof data.image === "string" &&
    typeof data.alt === "string" &&
    typeof data.seoTitle === "string" &&
    typeof data.seoDescription === "string" &&
    Array.isArray(data.deliverables) &&
    Array.isArray(data.caseStudies) &&
    Array.isArray(data.process) &&
    Array.isArray(data.bannerStats) &&
    Array.isArray(data.faqs) &&
    Array.isArray(data.keywords)
  );
}

export async function getContentRecords(
  type: ContentType,
  options: { includeUnpublished?: boolean; seed?: boolean } = {},
): Promise<PublicContentRecord[]> {
  await connectToDatabase();
  const defaults = seedData[type] ?? [];

  if (options.seed !== false && !(await ContentSeed.exists({ _id: type }))) {
    try {
      for (const [index, data] of defaults.entries()) {
        const slug =
          typeof data.slug === "string"
            ? data.slug
            : typeof data.key === "string"
              ? data.key.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
            : typeof data.name === "string"
              ? data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
              : `${type}-${index + 1}`;
        await ContentRecord.updateOne(
          { type, slug },
          { $setOnInsert: { type, slug, data, published: true } },
          { upsert: true },
        );
      }
      await ContentSeed.create({ _id: type });
    } catch (error) {
      if (
        typeof error !== "object" ||
        error === null ||
        !("code" in error) ||
        error.code !== 11000
      ) {
        throw error;
      }
    }
  }

  const filter = options.includeUnpublished
    ? { type }
    : { type, published: true };
  const records = await ContentRecord.find(filter)
    .sort({ "data.order": 1, createdAt: 1, _id: 1 })
    .lean();

  return records.map((record) => ({
    id: String(record._id),
    type: record.type as ContentType,
    slug: record.slug,
    data: record.data as Record<string, unknown>,
    published: record.published,
  }));
}

export async function getContentRecordBySlug(
  type: ContentType,
  slug: string,
) {
  await getContentRecords(type);
  await connectToDatabase();
  const record = await ContentRecord.findOne({ type, slug, published: true }).lean();
  if (!record) return null;

  return {
    id: String(record._id),
    type: record.type as ContentType,
    slug: record.slug,
    data: record.data as Record<string, unknown>,
    published: record.published,
  } satisfies PublicContentRecord;
}

export async function getContactSettings(): Promise<ContactSettings> {
  const record = (await getContentRecords("siteContent")).find(
    (entry) => entry.data.key === "contact",
  );
  const value = record?.data.value;
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return defaultContactSettings;
  }
  const settings = value as Record<string, unknown>;
  return {
    phones:
      Array.isArray(settings.phones) &&
      settings.phones.length > 0 &&
      settings.phones.every((phone) => typeof phone === "string")
        ? settings.phones
        : defaultContactSettings.phones,
    emails:
      Array.isArray(settings.emails) &&
      settings.emails.length > 0 &&
      settings.emails.every((email) => typeof email === "string")
        ? settings.emails
        : defaultContactSettings.emails,
    address:
      typeof settings.address === "string" && settings.address.trim()
        ? settings.address
        : defaultContactSettings.address,
    whatsappNumber:
      typeof settings.whatsappNumber === "string" &&
      /^\d{8,15}$/.test(settings.whatsappNumber)
        ? settings.whatsappNumber
        : defaultContactSettings.whatsappNumber,
  };
}
