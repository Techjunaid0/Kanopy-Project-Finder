import type { Project } from "@/app/types/project";
import { filterByCategory } from "@/lib/project-search";

export default function ProjectStats({ projects }: { projects: Project[] }) {
  const stats = [
    { label: "Total projects", items: projects },
    { label: "Government projects", items: filterByCategory(projects, "government") },
    { label: "Software projects", items: filterByCategory(projects, "software") },
  ];

  return (
    <dl className="grid grid-cols-1 divide-y rounded-lg border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {stats.map(({ label, items }) => (
        <div
          key={label}
          className="flex items-center justify-between gap-2 px-5 py-3 sm:block sm:py-5"
        >
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="flex items-baseline gap-2 sm:mt-1">
            <span className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
              {items.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {items.filter((project) => project.status === "Open").length} open
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
