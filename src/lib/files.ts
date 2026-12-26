import type { Project } from "@/lib/types";

/** Every page is a file in the explorer. The href is the real address. */
export type SiteFile = { href: string; name: string; label: string; folder?: "projects" };

const pages: SiteFile[] = [
  { href: "/", name: "home.tsx", label: "Home" },
  { href: "/about", name: "about.md", label: "About me" },
  { href: "/stack", name: "stack.yaml", label: "Skills and tools" },
  { href: "/services", name: "services.ts", label: "Services" },
  { href: "/contact", name: "contact.sh", label: "Contact" },
];

type ProjectName = Pick<Project, "slug" | "title" | "stack">;

export const projectFileName = ({ slug, stack }: ProjectName) =>
  `${slug}.${/python|fastapi/i.test(stack[0] ?? "") ? "py" : "tsx"}`;

export function siteFiles(projects: ProjectName[]): SiteFile[] {
  return [
    ...pages.slice(0, 4),
    { href: "/projects", name: "index.ts", label: "All projects", folder: "projects" },
    ...projects.map((project) => ({
      href: `/projects/${project.slug}`,
      name: projectFileName(project),
      label: project.title,
      folder: "projects" as const,
    })),
    pages[4],
  ];
}

export const extension = (name: string) => name.split(".").pop() ?? "";

export const LANGUAGE: Record<string, string> = {
  tsx: "TypeScript JSX",
  ts: "TypeScript",
  py: "Python",
  md: "Markdown",
  yaml: "YAML",
  sh: "Shell Script",
};
