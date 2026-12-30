"use server";

import { redirect } from "next/navigation";
import { findAuthorizedUser } from "@/config/authorized-users";
import { clearSession, createSession } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { safeRedirectPath } from "@/lib/redirect";

export interface LoginState {
  email: string;
  error?: string;
  fieldErrors?: { email?: string; password?: string };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PASSWORD_LENGTH = 200;

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function loginUser(
  _previous: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = readField(formData, "email").trim().toLowerCase();
  const password = readField(formData, "password");

  const fieldErrors: LoginState["fieldErrors"] = {};
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (!password) fieldErrors.password = "Enter your password.";
  if (fieldErrors.email || fieldErrors.password) return { email, fieldErrors };

  const user = findAuthorizedUser(email);
  const passwordMatches =
    password.length <= MAX_PASSWORD_LENGTH &&
    (await verifyPassword(password, user?.passwordHash));

  // One message for both cases, so the form doesn't reveal who is on the list.
  if (!user || !passwordMatches) {
    return {
      email,
      error:
        "We couldn't sign you in. Check your password, and that your email has been authorized for access.",
    };
  }

  await createSession(user.email);
  redirect(safeRedirectPath(readField(formData, "next")));
}

export async function logoutUser(): Promise<void> {
  await clearSession();
  redirect("/auth/login");
}
