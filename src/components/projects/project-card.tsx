import { Building2, MapPin } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/app/types/project";
import { CategoryLabel, StatusBadge } from "@/components/projects/badges";
import { formatBudget, formatDate } from "@/lib/format";

export default function ProjectCard({
  project,
  searchString,
}: {
  project: Project;
  /** Carried to the details page so "Back to results" can restore it. */
  searchString: string;
}) {
  return (
    <article className="relative flex flex-col rounded-lg border bg-card p-5 transition-colors focus-within:ring-2 focus-within:ring-ring hover:border-primary/50">
      <div className="flex items-center justify-between gap-3">
        <CategoryLabel category={project.category} />
        <StatusBadge status={project.status} />
      </div>
      <h3 className="mt-3 text-base font-semibold tracking-tight">
        <Link
          href={`/projects/${project.id}${searchString}`}
          className="outline-none after:absolute after:inset-0"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-1.5 mb-4 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <div className="mt-auto space-y-1.5 text-sm">
        <p className="flex items-center gap-2">
          <Building2 className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Organization:</span>
          {project.organization}
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Location:</span>
          {project.location}
        </p>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-4 border-t pt-4 text-sm">
        <div>
          <dt className="text-muted-foreground">Budget</dt>
          <dd className="font-medium tabular-nums">{formatBudget(project.budget)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Deadline</dt>
          <dd className="font-medium tabular-nums">{formatDate(project.deadline)}</dd>
        </div>
      </dl>
    </article>
  );
}
