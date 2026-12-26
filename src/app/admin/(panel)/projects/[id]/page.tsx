import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { ProjectForm } from "@/components/admin/project-form";
import { requireAdmin } from "@/lib/auth";
import type { ProjectRow } from "@/lib/types";
import { deleteProject } from "../../../actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> };

export default async function EditProjectPage({ params, searchParams }: Props) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { created } = await searchParams;
  if (!z.uuid().safeParse(id).success) notFound();

  const { data, error } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load the project: ${error.message}`);
  if (!data) notFound();
  const project = data as ProjectRow;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="display-sm text-4xl">{project.title}</h1>
        <div className="flex items-center gap-2">
          {project.published && <Link href={`/projects/${project.slug}`} className="text-link px-3 py-2">View page</Link>}
          <ConfirmButton action={deleteProject.bind(null, project.id)} question={`Delete ${project.title}? This cannot be undone. To hide it instead, untick “Show on the site”.`}>
            Delete project
          </ConfirmButton>
        </div>
      </div>
      {created && <p role="status" className="mt-4 font-medium">Project added.</p>}
      <ProjectForm project={project} />
    </>
  );
}
