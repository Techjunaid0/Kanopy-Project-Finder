"use client";

import { useEffect } from "react";
import { logoutUser } from "@/app/actions/auth";

export default function LogoutPage() {
  useEffect(() => {
    void logoutUser();
  }, []);

  return (
    <p role="status" className="text-center text-sm text-muted-foreground">
      Logging out…
    </p>
  );
}
