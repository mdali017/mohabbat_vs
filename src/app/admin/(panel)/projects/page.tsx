import Link from "next/link";
import { Plus } from "lucide-react";
import { ProjectMeta } from "@/components/site/project-meta";
import { requireAdmin } from "@/lib/auth";
import type { ProjectRow } from "@/lib/types";

export default async function AdminProjectsPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("projects").select("*").order("sort_order").order("year", { ascending: false });
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  const projects = data as ProjectRow[];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="display-sm text-4xl">Projects</h1>
        <Link href="/admin/projects/new" className="btn btn-primary"><Plus size={18} aria-hidden="true" /> Add project</Link>
      </div>
      {projects.length === 0 ? (
        <p className="mt-6 text-lg text-muted">No projects yet. Run supabase/seed.sql to load the starting set, or add one.</p>
      ) : (
        <ul className="mt-8 border-b border-line">
          {projects.map((project) => (
            <li key={project.id} className="border-t border-line">
              <Link href={`/admin/projects/${project.id}`} className="grid gap-x-8 gap-y-1 py-4 hover:text-accent md:grid-cols-[4rem_1fr_auto_12rem] md:items-center">
                <span className="hidden tabular-nums text-muted md:block">{project.sort_order}</span>
                <span>
                  <span className="block text-lg font-bold">{project.title}</span>
                  <span className="text-muted">{project.tagline}</span>
                </span>
                <ProjectMeta project={project} />
                <span className="text-sm font-medium text-muted">
                  {!project.published ? "Hidden from the site" : project.featured ? "Featured on home" : "Under earlier work"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
