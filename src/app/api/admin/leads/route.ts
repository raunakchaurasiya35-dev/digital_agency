import { apiError } from "@/lib/api";
import { requireAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { Lead } from "@/lib/models";

export async function GET() {
  const authError = await requireAdminSession();
  if (authError) return authError;
  try {
    await connectToDatabase();
    const leads = await Lead.find().sort({ createdAt: -1 }).limit(500).lean();
    return Response.json({ leads });
  } catch (error) {
    return apiError(error);
  }
}
