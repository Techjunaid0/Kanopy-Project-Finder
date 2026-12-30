"use client";

import { LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";
import { logoutUser } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="outline" size="sm" disabled={pending}>
      <LogOut aria-hidden="true" />
      {pending ? "Logging out…" : "Log out"}
    </Button>
  );
}

export default function LogoutButton() {
  return (
    <form action={logoutUser}>
      <SubmitButton />
    </form>
  );
}
