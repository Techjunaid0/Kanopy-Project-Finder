export const PROJECT_CATEGORIES = ["government", "software"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectStatus = "Open" | "In review" | "Awarded" | "Closed";

export interface Project {
  id: string;
  reference: string;
  title: string;
  /** One or two sentences, shown on cards. */
  description: string;
  /** Full text, shown on the details page. */
  overview: string;
  requirements: string[];
  category: ProjectCategory;
  organization: string;
  location: string;
  /** US dollars. Null when the organization hasn't published a budget. */
  budget: number | null;
  /** ISO dates (YYYY-MM-DD). */
  publishedDate: string;
  deadline: string;
  duration: string;
  contractType: string;
  status: ProjectStatus;
}
