import bcrypt from "bcryptjs";
import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import {
  createSessionToken,
  hasAdminSession,
  hasSameOrigin,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/auth";
import { clearAuthAttempts, consumeAuthAttempt } from "@/lib/auth-rate-limit";
import { connectToDatabase } from "@/lib/db";
import { AdminUser } from "@/lib/models";

const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_AUTH_ATTEMPTS = 5;

function requestAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  ).slice(0, 128);
}

function tooManyAttempts(resetAt: Date) {
  const retryAfter = Math.max(1, Math.ceil((resetAt.getTime() - Date.now()) / 1000));
  const minutes = Math.max(1, Math.ceil(retryAfter / 60));
  return Response.json(
    { error: `Too many tries. Please wait about ${minutes} minute${minutes === 1 ? "" : "s"} before trying again.` },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
}

export async function GET() {
  try {
    await connectToDatabase();
    const configured = Boolean(await AdminUser.exists({ _id: "primary-admin" }));
    const setupSecret = process.env.ADMIN_SETUP_SECRET;
    const setupSecretRequired = process.env.NODE_ENV === "production";
    return Response.json({
      configured,
      authenticated: await hasAdminSession(),
      setupSecretRequired,
      setupAvailable:
        configured ||
        !setupSecretRequired ||
        Boolean(setupSecret && setupSecret.length >= 32),
    });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  if (!hasSameOrigin(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 10_000) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  try {
    const body: unknown = await request.json();
    if (
      typeof body !== "object" ||
      body === null ||
      !("action" in body) ||
      !("email" in body) ||
      !("password" in body)
    ) {
      return Response.json({ error: "Invalid authentication request." }, { status: 400 });
    }

    const { action, email, password, setupSecret } = body as {
      action: unknown;
      email: unknown;
      password: unknown;
      setupSecret?: unknown;
    };
    if (
      typeof action !== "string" ||
      !["register", "login"].includes(action) ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return Response.json({ error: "Invalid authentication request." }, { status: 400 });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
      password.length > 72
    ) {
      return Response.json({ error: "Enter a valid email and password." }, { status: 400 });
    }

    await connectToDatabase();
    const existing = await AdminUser.exists({ _id: "primary-admin" });

    if (action === "register") {
      if (existing) {
        return Response.json(
          { error: "Admin setup is already complete. Please log in." },
          { status: 409 },
        );
      }
      const setupAttempts = await consumeAuthAttempt(
        "setup",
        requestAddress(request),
        ATTEMPT_WINDOW_MS,
      );
      if (setupAttempts.count > MAX_AUTH_ATTEMPTS) {
        return tooManyAttempts(setupAttempts.resetAt);
      }
      if (password.length < 12) {
        return Response.json(
          { error: "Use a password with at least 12 characters." },
          { status: 400 },
        );
      }
      if (process.env.NODE_ENV === "production") {
        const expected = process.env.ADMIN_SETUP_SECRET;
        if (!expected || expected.length < 32) {
          return Response.json(
            { error: "Secure account setup is temporarily unavailable. Please contact your website support." },
            { status: 503 },
          );
        }
        if (typeof setupSecret !== "string") {
          return Response.json({ error: "Enter the one-time setup code provided by your website support." }, { status: 401 });
        }
        const expectedBytes = Buffer.from(expected);
        const receivedBytes = Buffer.from(setupSecret);
        if (
          expectedBytes.length !== receivedBytes.length ||
          !timingSafeEqual(expectedBytes, receivedBytes)
        ) {
          return Response.json({ error: "That setup code is not correct. Please check it and try again." }, { status: 401 });
        }
      }

      const passwordHash = await bcrypt.hash(password, 12);
      try {
        await AdminUser.create({
          _id: "primary-admin",
          email: normalizedEmail,
          passwordHash,
        });
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "code" in error &&
          error.code === 11000
        ) {
          return Response.json(
            { error: "Admin setup has already been completed." },
            { status: 409 },
          );
        }
        throw error;
      }

      const response = NextResponse.json({ ok: true });
      response.cookies.set(SESSION_COOKIE, createSessionToken(), sessionCookieOptions());
      return response;
    }

    const address = requestAddress(request);
    const loginAttempts = await consumeAuthAttempt("login", address, ATTEMPT_WINDOW_MS);
    if (loginAttempts.count > MAX_AUTH_ATTEMPTS) return tooManyAttempts(loginAttempts.resetAt);

    const admin = await AdminUser.findById("primary-admin").select("+passwordHash");
    const passwordMatches = admin
      ? await bcrypt.compare(password, admin.passwordHash)
      : false;
    if (!admin || admin.email !== normalizedEmail || !passwordMatches) {
      return Response.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    await clearAuthAttempts("login", address);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, createSessionToken(), sessionCookieOptions());
    return response;
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(request: Request) {
  if (!hasSameOrigin(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions(), maxAge: 0 });
  return response;
}
