import { Code2, Landmark } from "lucide-react";
import type { ProjectCategory, ProjectStatus } from "@/app/types/project";
import { CATEGORY_LABELS } from "@/lib/project-search";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS = { government: Landmark, software: Code2 };

const STATUS_DOTS: Record<ProjectStatus, string> = {
  Open: "bg-emerald-600",
  "In review": "bg-amber-500",
  Awarded: "bg-sky-600",
  Closed: "bg-neutral-400",
};

export function CategoryLabel({ category }: { category: ProjectCategory }) {
  const Icon = CATEGORY_ICONS[category];
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
      <Icon className="size-4" aria-hidden="true" />
      {CATEGORY_LABELS[category]}
    </span>
  );
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border bg-card px-2.5 py-0.5 text-xs font-medium">
      <span className={cn("size-2 rounded-full", STATUS_DOTS[status])} />
      {status}
    </span>
  );
}
