import mongoose from "mongoose";
import { apiError, isPlainRecord } from "@/lib/api";
import { hasSameOrigin, requireAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { Lead } from "@/lib/models";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const authError = await requireAdminSession();
  if (authError) return authError;
  if (!hasSameOrigin(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid lead ID." }, { status: 400 });
    }
    const body: unknown = await request.json();
    if (!isPlainRecord(body) || !["new", "contacted", "qualified", "won", "lost"].includes(String(body.status))) {
      return Response.json({ error: "Select a valid lead status." }, { status: 400 });
    }
    await connectToDatabase();
    const lead = await Lead.findByIdAndUpdate(
      id,
      { status: body.status },
      { new: true, runValidators: true },
    ).lean();
    if (!lead) return Response.json({ error: "Lead not found." }, { status: 404 });
    return Response.json({ lead });
  } catch (error) {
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
      return Response.json({ error: "Invalid lead ID." }, { status: 400 });
    }
    await connectToDatabase();
    const lead = await Lead.findByIdAndDelete(id);
    if (!lead) return Response.json({ error: "Lead not found." }, { status: 404 });
    return Response.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
