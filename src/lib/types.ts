export type ProjectStatus = "live" | "in_progress" | "completed";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  /** Paragraphs separated by a blank line. */
  body: string;
  year: number;
  status: ProjectStatus;
  stack: string[];
  highlights: string[];
  cover_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  updated_at: string;
};

export type ProjectRow = Project & { id: string; created_at: string };

export type Profile = {
  name: string;
  role: string;
  headline: string;
  intro: string;
  /** Paragraphs separated by a blank line. */
  about: string;
  location: string;
  email: string;
  available: boolean;
  github_url: string;
  linkedin_url: string;
  cv_url: string | null;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  topic: string;
  body: string;
  read_at: string | null;
  created_at: string;
};
