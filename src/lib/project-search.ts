import {
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
} from "@/app/types/project";

export type CategoryFilter = ProjectCategory | "all";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  government: "Government",
  software: "Software",
};

export function parseCategory(
  value: string | null | undefined
): CategoryFilter {
  return PROJECT_CATEGORIES.find((category) => category === value) ?? "all";
}

/** Matches when every word appears in the title, description, or category. */
export function searchProjects(
  projects: readonly Project[],
  query: string
): Project[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter((project) => {
    const text = [
      project.title,
      project.description,
      CATEGORY_LABELS[project.category],
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}

export function filterByCategory(
  projects: readonly Project[],
  category: CategoryFilter
): Project[] {
  return projects.filter(
    (project) => category === "all" || project.category === category
  );
}

/** Builds "?q=...&category=...", or "" when nothing is set. */
export function buildSearchString(
  query: string,
  category: CategoryFilter
): string {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (category !== "all") params.set("category", category);
  const result = params.toString();
  return result ? `?${result}` : "";
}
