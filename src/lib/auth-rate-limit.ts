import "server-only";
import { createHmac } from "node:crypto";
import { LoginAttempt } from "@/lib/models";

type AttemptWindow = {
  count: number;
  resetAt: Date;
};

function attemptKey(scope: string, identifier: string) {
  const secret = process.env.MONGO_URI;
  if (!secret) throw new Error("MONGO_URI is required to protect admin authentication.");
  return createHmac("sha256", secret)
    .update(`${scope}:${identifier}`)
    .digest("hex");
}

export async function consumeAuthAttempt(
  scope: string,
  identifier: string,
  windowMilliseconds: number,
): Promise<AttemptWindow> {
  const key = attemptKey(scope, identifier);
  const now = new Date();
  const resetAt = new Date(now.getTime() + windowMilliseconds);

  for (let retry = 0; retry < 5; retry += 1) {
    const current = await LoginAttempt.findById(key).lean();
    if (!current) {
      try {
        const created = await LoginAttempt.create({ _id: key, count: 1, resetAt });
        return { count: created.count, resetAt: created.resetAt };
      } catch (error) {
        if (
          typeof error !== "object" ||
          error === null ||
          !("code" in error) ||
          error.code !== 11000
        ) {
          throw error;
        }
        continue;
      }
    }

    if (current.resetAt.getTime() <= now.getTime()) {
      const restarted = await LoginAttempt.findOneAndUpdate(
        { _id: key, resetAt: current.resetAt },
        { $set: { count: 1, resetAt } },
        { new: true },
      ).lean();
      if (restarted) return { count: restarted.count, resetAt: restarted.resetAt };
      continue;
    }

    const incremented = await LoginAttempt.findOneAndUpdate(
      { _id: key, resetAt: { $gt: now } },
      { $inc: { count: 1 } },
      { new: true },
    ).lean();
    if (incremented) return { count: incremented.count, resetAt: incremented.resetAt };
  }

  throw new Error("Could not update the admin authentication rate limit.");
}

export async function clearAuthAttempts(scope: string, identifier: string) {
  await LoginAttempt.deleteOne({ _id: attemptKey(scope, identifier) });
}
