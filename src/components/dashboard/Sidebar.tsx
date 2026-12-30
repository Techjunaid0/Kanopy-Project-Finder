import { Suspense } from "react";
import Logo from "@/components/brand/logo";
import NavLinks from "@/components/dashboard/nav-links";

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col bg-sidebar px-3 text-sidebar-foreground lg:flex">
      <Logo className="h-16 px-3 text-white" />
      <div className="mt-4">
        <Suspense>
          <NavLinks />
        </Suspense>
      </div>
    </aside>
  );
}
