"use client";

import { Search, SearchX, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/app/types/project";
import ProjectCard from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import {
  buildSearchString,
  CATEGORY_LABELS,
  filterByCategory,
  parseCategory,
  searchProjects,
  type CategoryFilter,
} from "@/lib/project-search";
import { cn } from "@/lib/utils";

const FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "government", label: CATEGORY_LABELS.government },
  { value: "software", label: CATEGORY_LABELS.software },
];

export default function ProjectFinder({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const category = parseCategory(searchParams.get("category"));
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  // Follow URL changes made elsewhere (sidebar links, browser back). This reads
  // window.location because searchParams can lag behind fast typing.
  useEffect(() => {
    const urlQuery = new URLSearchParams(window.location.search).get("q") ?? "";
    setQuery((current) => (current.trim() === urlQuery ? current : urlQuery));
  }, [searchParams]);

  // The search lives in the URL so results can be shared and returned to.
  function updateSearch(nextQuery: string, nextCategory: CategoryFilter) {
    setQuery(nextQuery);
    window.history.replaceState(
      null,
      "",
      `/dashboard${buildSearchString(nextQuery, nextCategory)}`
    );
  }

  function clearSearch() {
    updateSearch("", "all");
    inputRef.current?.focus();
  }

  const matches = searchProjects(projects, query);
  const results = filterByCategory(matches, category);

  return (
    <section aria-label="Projects">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="searchbox"
            value={query}
            onChange={(event) => updateSearch(event.target.value, category)}
            placeholder="Search projects by keyword"
            aria-label="Search projects"
            autoComplete="off"
            className="h-11 w-full rounded-md border border-input bg-card pr-11 pl-10 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 md:text-sm"
          />
          {query && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Clear search text"
              onClick={() => {
                updateSearch("", category);
                inputRef.current?.focus();
              }}
              className="absolute top-1 right-1"
            >
              <X />
            </Button>
          )}
        </div>
        <div
          role="group"
          aria-label="Filter by category"
          className="flex rounded-md border border-input bg-card p-1"
        >
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => updateSearch(query, value)}
              className={cn(
                "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-sm px-3 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                category === value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {label}
              <span className="tabular-nums opacity-80">
                {filterByCategory(matches, value).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="mt-5 mb-3 text-sm text-muted-foreground">
        {results.length} {results.length === 1 ? "project" : "projects"}
        {query.trim() && ` matching “${query.trim()}”`}
      </p>

      {results.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.map((project) => (
            <li key={project.id} className="grid">
              <ProjectCard
                project={project}
                searchString={buildSearchString(query, category)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center rounded-lg border border-dashed bg-card px-6 py-14 text-center">
          <SearchX className="size-8 text-muted-foreground" aria-hidden="true" />
          <h3 className="mt-4 font-semibold">No projects match your search</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {matches.length > 0
              ? "There are matches in the other category. Clear the filters to see them."
              : "Check the spelling, or try a broader word such as “portal” or “network”."}
          </p>
          <Button variant="outline" className="mt-5" onClick={clearSearch}>
            Clear search and filters
          </Button>
        </div>
      )}
    </section>
  );
}
