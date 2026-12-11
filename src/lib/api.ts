import type { ContentType } from "@/lib/models";

export function apiError(error: unknown) {
  if (error instanceof Error && error.message.includes("MONGO_URI")) {
    return Response.json(
      { error: "Database is not configured. Set MONGO_URI in the server environment." },
      { status: 503 },
    );
  }
  if (
    error instanceof Error &&
    (error.name === "MongoServerSelectionError" ||
      error.name === "MongooseServerSelectionError")
  ) {
    return Response.json(
      { error: "Could not connect to MongoDB. Check MONGO_URI and database access." },
      { status: 503 },
    );
  }
  console.error("API request failed:", error);
  return Response.json({ error: "The request could not be completed." }, { status: 500 });
}

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    (Object.getPrototypeOf(value) === Object.prototype ||
      Object.getPrototypeOf(value) === null)
  );
}

export function validateContentData(value: unknown, depth = 0): value is Record<string, unknown> {
  if (!isPlainRecord(value) || depth > 8) return false;
  return Object.entries(value).every(([key, item]) => {
    if (
      key.length > 100 ||
      key.startsWith("$") ||
      key.includes(".") ||
      ["__proto__", "prototype", "constructor"].includes(key)
    ) {
      return false;
    }
    if (typeof item === "string") return item.length <= 20_000;
    if (typeof item === "number") return Number.isFinite(item);
    if (typeof item === "boolean" || item === null) return true;
    if (Array.isArray(item)) {
      return item.length <= 500 && item.every((entry) => validateNested(entry, depth + 1));
    }
    return validateContentData(item, depth + 1);
  });
}

export function validateContentRecord(
  type: ContentType,
  data: Record<string, unknown>,
) {
  switch (type) {
    case "service":
      return (
        typeof data.wheelNum === "number" &&
        typeof data.wheelLine1 === "string" &&
        typeof data.wheelLine2 === "string" &&
        typeof data.wheelColor === "string" &&
        typeof data.badge === "string" &&
        typeof data.headlineDark === "string" &&
        typeof data.headlineRedItalic === "string" &&
        typeof data.shortTitle === "string" &&
        typeof data.heroDescription === "string" &&
        typeof data.wheelDesc === "string" &&
        typeof data.primaryCta === "string" &&
        typeof data.secondaryCta === "string" &&
        typeof data.image === "string" &&
        typeof data.alt === "string" &&
        typeof data.topStatValue === "string" &&
        typeof data.topStatLabel === "string" &&
        typeof data.bottomStatValue === "string" &&
        typeof data.bottomStatLabel === "string" &&
        typeof data.turnaround === "string" &&
        typeof data.deliverablesHeading === "string" &&
        typeof data.processHeading === "string" &&
        typeof data.seoTitle === "string" &&
        typeof data.seoDescription === "string" &&
        Array.isArray(data.deliverables) &&
        Array.isArray(data.caseStudies) &&
        Array.isArray(data.process) &&
        Array.isArray(data.bannerStats) &&
        Array.isArray(data.faqs) &&
        Array.isArray(data.tools) &&
        Array.isArray(data.ctaSelectOptions) &&
        Array.isArray(data.keywords)
      );
    case "blog":
      return (
        typeof data.title === "string" &&
        typeof data.excerpt === "string" &&
        typeof data.category === "string" &&
        typeof data.publishedISO === "string" &&
        typeof data.author === "string" &&
        typeof data.image === "string" &&
        typeof data.alt === "string" &&
        Array.isArray(data.tags) &&
        Array.isArray(data.sections)
      );
    case "review":
      return (
        typeof data.name === "string" &&
        typeof data.role === "string" &&
        typeof data.service === "string" &&
        typeof data.result === "string" &&
        typeof data.quote === "string" &&
        typeof data.initials === "string"
      );
    case "client":
      return typeof data.name === "string" && typeof data.industry === "string";
    case "project":
      return (
        typeof data.title === "string" &&
        typeof data.description === "string" &&
        typeof data.category === "string" &&
        typeof data.client === "string" &&
        typeof data.metric === "string" &&
        typeof data.image === "string" &&
        typeof data.alt === "string" &&
        Array.isArray(data.tags)
      );
    case "faq":
      return typeof data.question === "string" && typeof data.answer === "string";
    case "siteContent":
      return typeof data.key === "string" && typeof data.value !== "undefined";
  }
}

function validateNested(value: unknown, depth: number): boolean {
  if (typeof value === "string") return value.length <= 20_000;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value === "boolean" || value === null) return true;
  if (Array.isArray(value)) {
    return value.length <= 500 && value.every((item) => validateNested(item, depth + 1));
  }
  return validateContentData(value, depth + 1);
}
