import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { connectToDatabase } from "@/lib/db";
import { AdminUser } from "@/lib/models";

export const SESSION_COOKIE = "yda_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

function sessionSecret() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is required to sign admin sessions.");
  return createHmac("sha256", uri)
    .update("yash-digital-admin-session-v1")
    .digest();
}

function signature(payload: string) {
  return createHmac("sha256", sessionSecret())
    .update(payload)
    .digest("base64url");
}

export function createSessionToken() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(`primary-admin:${expiresAt}`).toString("base64url");
  return `${payload}.${signature(payload)}`;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export async function hasAdminSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const [payload, providedSignature] = parts;

  const expectedSignature = signature(payload);
  const provided = Buffer.from(providedSignature);
  const expected = Buffer.from(expectedSignature);
  if (
    provided.length !== expected.length ||
    !timingSafeEqual(provided, expected)
  ) {
    return false;
  }

  const sessionFields = Buffer.from(payload, "base64url").toString("utf8").split(":");
  if (sessionFields.length !== 2) return false;
  const [adminId, expiresAt] = sessionFields;
  const expiration = Number(expiresAt);
  await io();
  if (
    adminId !== "primary-admin" ||
    !Number.isSafeInteger(expiration) ||
    expiration <= Math.floor(Date.now() / 1000)
  ) {
    return false;
  }

  await connectToDatabase();
  return Boolean(await AdminUser.exists({ _id: adminId }));
}

export async function requireAdminSession() {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Authentication required." }, { status: 401 });
  }
  return null;
}

export function hasSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
