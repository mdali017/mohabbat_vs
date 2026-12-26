import type { Project, ProjectStatus } from "@/lib/types";

const LABEL: Record<ProjectStatus, string> = {
  live: "Live",
  in_progress: "In development",
  completed: "Completed",
};
const DOT: Record<ProjectStatus, string> = {
  live: "bg-green",
  in_progress: "bg-orange",
  completed: "bg-accent",
};

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[0.8rem] text-muted">
      <span className={`h-2.5 w-2.5 rounded-[3px] ${DOT[project.status]}`} aria-hidden="true" />
      {LABEL[project.status]}, {project.year}
    </p>
  );
}
