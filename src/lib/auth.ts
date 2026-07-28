import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export function getAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS || "";
  return raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
}

export function isAdminEmail(email?: string | null) {
  return Boolean(email && getAdminEmails().includes(email.toLowerCase()));
}

export async function requireAdmin(request: Request) {
  const token = await getToken({
    req: request as unknown as NextRequest,
    secret: process.env.AUTH_SECRET,
  });
  const email = typeof token?.email === "string" ? token.email : null;

  if (!email) return { status: 401, body: { error: "Unauthorized" } } as const;
  if (!isAdminEmail(email)) return { status: 403, body: { error: "Forbidden" } } as const;

  return { status: 200, session: { user: { email } } } as const;
}
