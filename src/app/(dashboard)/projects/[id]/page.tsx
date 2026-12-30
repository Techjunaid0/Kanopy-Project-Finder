import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryLabel, StatusBadge } from "@/components/projects/badges";
import { formatBudget, formatDate } from "@/lib/format";
import {
  buildSearchString,
  CATEGORY_LABELS,
  parseCategory,
} from "@/lib/project-search";
import { getProjectById } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = await getProjectById((await params).id);
  return { title: project?.title ?? "Project not found" };
}

export default async function ProjectPage({
  params,
  searchParams,
}: ProjectPageProps) {
  const project = await getProjectById((await params).id);
  if (!project) notFound();

  const { q, category } = await searchParams;
  const resultsHref = `/dashboard${buildSearchString(
    firstValue(q),
    parseCategory(firstValue(category))
  )}`;

  const facts = [
    { label: "Budget", value: formatBudget(project.budget) },
    { label: "Deadline", value: formatDate(project.deadline) },
    { label: "Organization", value: project.organization },
    { label: "Location", value: project.location },
    { label: "Category", value: CATEGORY_LABELS[project.category] },
    { label: "Status", value: project.status },
    { label: "Duration", value: project.duration },
    { label: "Contract type", value: project.contractType },
    { label: "Published", value: formatDate(project.publishedDate) },
    { label: "Reference", value: project.reference },
  ];

  return (
    <article>
      <Link
        href={resultsHref}
        className="inline-flex items-center gap-1.5 rounded-sm py-1 text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to results
      </Link>

      <header className="mt-5 max-w-3xl">
        <div className="flex items-center gap-3">
          <CategoryLabel category={project.category} />
          <StatusBadge status={project.status} />
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {project.title}
        </h1>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-8 rounded-lg border bg-card p-5 sm:p-6 lg:col-span-2">
          <section>
            <h2 className="font-semibold">Overview</h2>
            <p className="mt-2 max-w-prose leading-relaxed">{project.overview}</p>
          </section>
          <section>
            <h2 className="font-semibold">Requirements</h2>
            <ul className="mt-2 max-w-prose list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
              {project.requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="rounded-lg border bg-card p-5 sm:p-6">
          <h2 className="font-semibold">Key details</h2>
          <dl className="mt-3 divide-y text-sm">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
