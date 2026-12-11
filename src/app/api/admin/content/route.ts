import {
  apiError,
  isPlainRecord,
  validateContentData,
  validateContentRecord,
} from "@/lib/api";
import { hasSameOrigin, requireAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { getContentRecords } from "@/lib/content";
import { CONTENT_TYPES, ContentRecord, type ContentType } from "@/lib/models";

export async function GET(request: Request) {
  const authError = await requireAdminSession();
  if (authError) return authError;

  try {
    await connectToDatabase();
    const kind = new URL(request.url).searchParams.get("type");
    if (kind) {
      if (!CONTENT_TYPES.includes(kind as ContentType)) {
        return Response.json({ error: "Unknown content type." }, { status: 400 });
      }
      return Response.json({ records: await getContentRecords(kind as ContentType, {
        includeUnpublished: true,
      }) });
    }

    const groups = await Promise.all(
      CONTENT_TYPES.map((type) =>
        getContentRecords(type, { includeUnpublished: true }),
      ),
    );
    return Response.json({ records: groups.flat() });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  const authError = await requireAdminSession();
  if (authError) return authError;
  if (!hasSameOrigin(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 500_000) {
    return Response.json({ error: "Record is too large." }, { status: 413 });
  }

  try {
    const body: unknown = await request.json();
    if (!isPlainRecord(body) || !isPlainRecord(body.data)) {
      return Response.json({ error: "A content object is required." }, { status: 400 });
    }
    if (!CONTENT_TYPES.includes(body.type as ContentType)) {
      return Response.json({ error: "Unknown content type." }, { status: 400 });
    }
    if (!validateContentData(body.data)) {
      return Response.json({ error: "Content contains an invalid or oversized value." }, { status: 400 });
    }
    if (!validateContentRecord(body.type as ContentType, body.data)) {
      return Response.json(
        { error: "Some important details are missing. Please fill them in and try again." },
        { status: 400 },
      );
    }

    const slugSource =
      [
        body.slug,
        body.data.slug,
        body.data.title,
        body.data.shortTitle,
        body.data.key,
        body.data.name,
        body.data.question,
      ].find(
        (value): value is string => typeof value === "string" && Boolean(value.trim()),
      ) ?? "";
    const slug = slugSource
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    if (!slug || slug.length > 160) {
      return Response.json({ error: "Add a title or name before saving." }, { status: 400 });
    }

    await connectToDatabase();
    const data = { ...body.data, slug };
    const record = await ContentRecord.create({
      type: body.type,
      slug,
      data,
      published: body.published === true,
    });
    return Response.json(
      {
        record: {
          id: String(record._id),
          type: record.type,
          slug: record.slug,
          data: record.data,
          published: record.published,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return Response.json({ error: "A record with that slug already exists." }, { status: 409 });
    }
    return apiError(error);
  }
}
