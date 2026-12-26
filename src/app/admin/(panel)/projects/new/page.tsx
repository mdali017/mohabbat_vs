import { ProjectForm } from "@/components/admin/project-form";
import { requireAdmin } from "@/lib/auth";

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="display-sm text-4xl">Add project</h1>
      <ProjectForm />
    </>
  );
}
