import { apiError, isPlainRecord } from "@/lib/api";
import { connectToDatabase } from "@/lib/db";
import { Lead } from "@/lib/models";

const submissions = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 12_000) {
    return Response.json({ error: "Inquiry is too large." }, { status: 413 });
  }
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
      }
    } catch {
      return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
    }
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const current = submissions.get(ip);
  if (current && current.resetAt > now && current.count >= 5) {
    return Response.json(
      { error: "Too many inquiries from this connection. Please try again later." },
      { status: 429 },
    );
  }

  try {
    const body: unknown = await request.json();
    if (!isPlainRecord(body)) {
      return Response.json({ error: "Invalid inquiry." }, { status: 400 });
    }
    if (typeof body.website === "string" && body.website.trim()) {
      return Response.json({ ok: true }, { status: 202 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "";
    const brandUrl = typeof body.brandUrl === "string" ? body.brandUrl.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (
      !name ||
      name.length > 120 ||
      !/^[+\d() .-]{7,40}$/.test(phone) ||
      !service ||
      service.length > 120 ||
      email.length > 254 ||
      (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
      brandUrl.length > 500 ||
      message.length > 5000
    ) {
      return Response.json(
        { error: "Enter a valid name, phone number, and service." },
        { status: 400 },
      );
    }

    await connectToDatabase();
    await Lead.create({ name, phone, email, service, brandUrl, message });
    submissions.set(
      ip,
      current && current.resetAt > now
        ? { count: current.count + 1, resetAt: current.resetAt }
        : { count: 1, resetAt: now + 10 * 60 * 1000 },
    );
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
