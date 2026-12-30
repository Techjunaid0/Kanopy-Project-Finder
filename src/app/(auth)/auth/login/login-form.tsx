"use client";

import { useActionState } from "react";
import { loginUser, type LoginState } from "@/app/actions/auth";
import FormField from "@/components/common/form-field";
import { Button } from "@/components/ui/button";

const INITIAL_STATE: LoginState = { email: "" };

export default function LoginForm({ next }: { next: string }) {
  const [state, formAction, isPending] = useActionState(loginUser, INITIAL_STATE);

  return (
    <form action={formAction} noValidate className="mt-6 space-y-4">
      <input type="hidden" name="next" value={next} />
      {state.error && (
        <p
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-red-800"
        >
          {state.error}
        </p>
      )}
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        defaultValue={state.email}
        error={state.fieldErrors?.email}
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        error={state.fieldErrors?.password}
      />
      <Button type="submit" size="lg" disabled={isPending} className="mt-2">
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
