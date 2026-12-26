"use client";

import { saveProject } from "@/app/admin/actions";
import type { ProjectRow } from "@/lib/types";
import { Check, SaveBar, TextArea, TextField, UploadField } from "./fields";
import { useKeptForm } from "./use-kept-form";

export function ProjectForm({ project }: { project?: ProjectRow }) {
  const { state, pending, onSubmit } = useKeptForm(saveProject.bind(null, project?.id ?? null));
  const { errors } = state;

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 grid max-w-[52rem] gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="title" label="Title" defaultValue={project?.title} maxLength={80} errors={errors} />
        <TextField name="slug" label="Page address" hint="The end of the link: /projects/naba-erp. Changing it breaks old links." defaultValue={project?.slug} maxLength={80} errors={errors} />
      </div>
      <TextField name="tagline" label="One-line description" hint="No full stop at the end." defaultValue={project?.tagline} maxLength={140} errors={errors} />
      <TextArea name="summary" label="Summary" hint="Two sentences. Google shows about 158 characters of it." rows={3} maxLength={400} defaultValue={project?.summary} errors={errors} />
      <TextArea name="body" label="The story" hint="Leave an empty line between paragraphs." rows={10} maxLength={8000} defaultValue={project?.body} errors={errors} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextArea name="highlights" label="What it does" hint="One per line." rows={6} defaultValue={project?.highlights.join("\n")} errors={errors} />
        <TextArea name="stack" label="Built with" hint="One per line." rows={6} defaultValue={project?.stack.join("\n")} errors={errors} />
      </div>
      <UploadField name="cover_url" label="Cover picture" hint="Best at 1280 × 800. Leave empty to use a drawn or plain cover." accept="image/webp,image/png,image/jpeg,image/avif" defaultValue={project?.cover_url ?? ""} errors={errors} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="live_url" label="Live site link" type="url" defaultValue={project?.live_url ?? ""} errors={errors} />
        <TextField name="repo_url" label="Code link" type="url" defaultValue={project?.repo_url ?? ""} errors={errors} />
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <TextField name="year" label="Year" inputMode="numeric" defaultValue={project?.year ?? new Date().getFullYear()} errors={errors} />
        <div>
          <label htmlFor="status" className="mb-1.5 block font-semibold">Status</label>
          <select id="status" name="status" defaultValue={project?.status ?? "live"} className="field">
            <option value="live">Live</option>
            <option value="in_progress">In development</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <TextField name="sort_order" label="Position" hint="Lower numbers come first." inputMode="numeric" defaultValue={project?.sort_order ?? 100} errors={errors} />
      </div>
      <div className="flex flex-wrap gap-x-8">
        <Check name="published" label="Show on the site" defaultChecked={project?.published ?? true} />
        <Check name="featured" label="Feature on the home page" defaultChecked={project?.featured ?? false} />
      </div>
      <SaveBar pending={pending} saved={state.saved} message={state.message} />
    </form>
  );
}
