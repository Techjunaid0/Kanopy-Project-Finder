import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  // Optional, for demos only: anyone who can open this page can see these.
  const { DEMO_EMAIL, DEMO_PASSWORD } = process.env;
  const demoLogin =
    DEMO_EMAIL && DEMO_PASSWORD
      ? { email: DEMO_EMAIL, password: DEMO_PASSWORD }
      : undefined;

  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Sign in</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        For authorized Kanopy team members.
      </p>
      <LoginForm
        next={typeof next === "string" ? next : ""}
        demoLogin={demoLogin}
      />
    </>
  );
}
