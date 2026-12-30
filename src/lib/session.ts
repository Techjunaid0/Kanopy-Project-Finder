import { findAuthorizedUser } from "@/config/authorized-users";
import { decrypt, encrypt } from "@/lib/encryption";

// Shared by the middleware (edge) and server code, so no next/headers here.

export const SESSION_COOKIE = "auth_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

export interface SessionUser {
  email: string;
  name: string;
}

interface SessionPayload {
  email: string;
  expiresAt: number;
}

function isSessionPayload(value: unknown): value is SessionPayload {
  if (typeof value !== "object" || value === null) return false;
  const payload = value as Record<string, unknown>;
  return (
    typeof payload.email === "string" && typeof payload.expiresAt === "number"
  );
}

export function sealSession(email: string): Promise<string> {
  const payload: SessionPayload = {
    email,
    expiresAt: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  };
  return encrypt(JSON.stringify(payload));
}

/** Returns the user only if the cookie is genuine, unexpired and still allowlisted. */
export async function readSession(
  cookieValue: string | undefined
): Promise<SessionUser | null> {
  if (!cookieValue) return null;
  const decrypted = await decrypt(cookieValue);
  if (!decrypted) return null;

  const payload: unknown = JSON.parse(decrypted);
  if (!isSessionPayload(payload) || payload.expiresAt <= Date.now()) return null;

  const user = findAuthorizedUser(payload.email);
  return user ? { email: user.email, name: user.name } : null;
}
