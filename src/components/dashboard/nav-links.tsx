"use client";

import { Code2, Landmark, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  buildSearchString,
  parseCategory,
  type CategoryFilter,
} from "@/lib/project-search";
import { cn } from "@/lib/utils";

const NAVIGATION: {
  name: string;
  category: CategoryFilter;
  icon: typeof LayoutDashboard;
}[] = [
  { name: "All projects", category: "all", icon: LayoutDashboard },
  { name: "Government", category: "government", icon: Landmark },
  { name: "Software", category: "software", icon: Code2 },
];

export default function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const activeCategory = parseCategory(useSearchParams().get("category"));

  return (
    <nav aria-label="Main" className="space-y-1">
      {NAVIGATION.map(({ name, category, icon: Icon }) => {
        const href = `/dashboard${buildSearchString("", category)}`;
        const active = pathname === "/dashboard" && activeCategory === category;
        return (
          <Link
            key={category}
            href={href}
            onClick={onNavigate}
            onNavigate={(event) => {
              // Already on the dashboard: only the filter changes, so update the
              // URL directly. The router cache can otherwise bring back the
              // search that ProjectFinder last wrote to the URL.
              if (pathname !== "/dashboard") return;
              event.preventDefault();
              window.history.pushState(null, "", href);
            }}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-emerald-400",
              active && "bg-sidebar-accent text-sidebar-accent-foreground"
            )}
          >
            <Icon className="size-4.5" aria-hidden="true" />
            {name}
          </Link>
        );
      })}
    </nav>
  );
}
