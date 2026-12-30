import "server-only";
import type { Project } from "@/app/types/project";
import { PROJECTS } from "@/data/projects";
import { requireUser } from "@/lib/auth";

// The only way to read project data. Each function checks the session itself,
// so a page can't expose data by forgetting to.

export async function getProjects(): Promise<Project[]> {
  await requireUser();
  return [...PROJECTS];
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  await requireUser();
  return PROJECTS.find((project) => project.id === id);
}
