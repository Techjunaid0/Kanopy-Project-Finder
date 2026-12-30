"use client";

import { Menu, X } from "lucide-react";
import { Suspense, useEffect, useRef } from "react";
import Logo from "@/components/brand/logo";
import NavLinks from "@/components/dashboard/nav-links";
import { Button } from "@/components/ui/button";

export default function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  // The menu is hidden on desktop, so don't leave the page blocked behind it.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open menu"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Menu className="size-5" />
      </Button>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-sidebar text-sidebar-foreground backdrop:bg-black/50"
      >
        <div className="h-full px-3">
          <div className="flex h-16 items-center justify-between pl-3">
            <Logo className="text-white" />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              onClick={close}
              className="hover:bg-sidebar-accent hover:text-white"
            >
              <X className="size-5" />
            </Button>
          </div>
          <div className="mt-4">
            <Suspense>
              <NavLinks onNavigate={close} />
            </Suspense>
          </div>
        </div>
      </dialog>
    </div>
  );
}
