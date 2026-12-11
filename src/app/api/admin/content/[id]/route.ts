import mongoose from "mongoose";
import {
  apiError,
  isPlainRecord,
  validateContentData,
  validateContentRecord,
} from "@/lib/api";
import { hasSameOrigin, requireAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { ContentRecord, type ContentType } from "@/lib/models";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const authError = await requireAdminSession();
  if (authError) return authError;
  if (!hasSameOrigin(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 500_000) {
    return Response.json({ error: "Record is too large." }, { status: 413 });
  }

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid record ID." }, { status: 400 });
    }
    const body: unknown = await request.json();
    if (!isPlainRecord(body)) {
      return Response.json({ error: "Invalid update." }, { status: 400 });
    }
    await connectToDatabase();

    const updates: Record<string, unknown> = {};
    if ("published" in body) {
      if (typeof body.published !== "boolean") {
        return Response.json({ error: "Published must be true or false." }, { status: 400 });
      }
      updates.published = body.published;
    }
    if ("data" in body) {
      if (!validateContentData(body.data)) {
        return Response.json({ error: "Content contains an invalid or oversized value." }, { status: 400 });
      }
      const current = await ContentRecord.findById(id).select("type").lean();
      if (!current) return Response.json({ error: "Record not found." }, { status: 404 });
      if (!validateContentRecord(current.type as ContentType, body.data)) {
        return Response.json(
          { error: "Some important details are missing. Please fill them in and try again." },
          { status: 400 },
        );
      }
      const slugSource =
        [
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
      updates.slug = slug;
      updates.data = { ...body.data, slug };
    }
    if (!Object.keys(updates).length) {
      return Response.json({ error: "No editable fields were provided." }, { status: 400 });
    }

    const record = await ContentRecord.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    if (!record) return Response.json({ error: "Record not found." }, { status: 404 });

    return Response.json({
      record: {
        id: String(record._id),
        type: record.type,
        slug: record.slug,
        data: record.data,
        published: record.published,
      },
    });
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

export async function DELETE(request: Request, { params }: RouteContext) {
  const authError = await requireAdminSession();
  if (authError) return authError;
  if (!hasSameOrigin(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid record ID." }, { status: 400 });
    }
    await connectToDatabase();
    const record = await ContentRecord.findByIdAndDelete(id);
    if (!record) return Response.json({ error: "Record not found." }, { status: 404 });
    return Response.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
