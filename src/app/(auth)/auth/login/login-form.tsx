"use client";

import { useActionState, useRef } from "react";
import { loginUser, type LoginState } from "@/app/actions/auth";
import FormField from "@/components/common/form-field";
import { Button } from "@/components/ui/button";

const INITIAL_STATE: LoginState = { email: "" };

interface LoginFormProps {
  next: string;
  demoLogin?: { email: string; password: string };
}

export default function LoginForm({ next, demoLogin }: LoginFormProps) {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [state, formAction, isPending] = useActionState(loginUser, INITIAL_STATE);

  function fillDemoLogin() {
    if (!demoLogin || !emailRef.current || !passwordRef.current) return;
    emailRef.current.value = demoLogin.email;
    passwordRef.current.value = demoLogin.password;
  }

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
        ref={emailRef}
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        defaultValue={state.email}
        error={state.fieldErrors?.email}
      />
      <FormField
        ref={passwordRef}
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        error={state.fieldErrors?.password}
      />
      <Button type="submit" size="lg" disabled={isPending} className="mt-2">
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
      {demoLogin && (
        <section className="rounded-md border bg-muted p-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-medium">Demo login</h2>
            <Button type="button" variant="outline" size="sm" onClick={fillDemoLogin}>
              Fill in
            </Button>
          </div>
          <dl className="mt-3 space-y-2">
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="font-mono break-all">{demoLogin.email}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Password</dt>
              <dd className="font-mono break-all">{demoLogin.password}</dd>
            </div>
          </dl>
        </section>
      )}
    </form>
  );
}
