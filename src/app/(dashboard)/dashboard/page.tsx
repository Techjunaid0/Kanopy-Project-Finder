import type { Metadata } from "next";
import ProjectFinder from "@/components/projects/project-finder";
import ProjectStats from "@/components/projects/project-stats";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects" };

export default async function DashboardPage() {
  const projects = await getProjects();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <ProjectStats projects={projects} />
      <ProjectFinder projects={projects} />
    </div>
  );
}
