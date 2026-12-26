"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { hasSupabase } from "@/lib/env";
import { sessionClient } from "@/lib/supabase/server";
import { fieldErrors, profileSchema, projectSchema, type FieldErrors } from "@/lib/validation";

export type FormState = { message?: string; saved?: boolean; errors?: FieldErrors };

const uuid = z.uuid();

/** Rebuilds every public page the next time someone visits it. */
const refreshSite = () => revalidatePath("/", "layout");

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  if (!hasSupabase) return { message: "Supabase is not connected yet." };
  const supabase = await sessionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  });
  if (error) {
    return {
      message:
        error.code === "invalid_credentials"
          ? "The email or password is not right."
          : "Could not sign in. Wait a moment and try again.",
    };
  }
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { message: "This account is not an admin of this site." };
  }
  redirect("/admin");
}

export async function signOut() {
  const { supabase } = await requireAdmin();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function setMessageRead(id: string, read: boolean) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase
    .from("messages")
    .update({ read_at: read ? new Date().toISOString() : null })
    .eq("id", uuid.parse(id));
  if (error) throw new Error(`Message not updated: ${error.message}`);
  revalidatePath("/admin");
}

export async function deleteMessage(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("messages").delete().eq("id", uuid.parse(id));
  if (error) throw new Error(`Message not deleted: ${error.message}`);
  revalidatePath("/admin");
}

export async function saveProject(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const parsed = projectSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    return { errors: fieldErrors(parsed.error), message: "Some fields need another look." };
  }

  const table = supabase.from("projects");
  const { data, error } = id
    ? await table.update(parsed.data).eq("id", uuid.parse(id)).select("id")
    : await table.insert(parsed.data).select("id");

  if (error) {
    return error.code === "23505"
      ? { errors: { slug: "Another project already uses this address." }, message: "Some fields need another look." }
      : { message: `Not saved: ${error.message}` };
  }
  if (!data.length) return { message: "Not saved: this project no longer exists." };

  refreshSite();
  if (!id) redirect(`/admin/projects/${data[0].id}?created=1`);
  return { saved: true };
}

export async function deleteProject(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("projects").delete().eq("id", uuid.parse(id));
  if (error) throw new Error(`Project not deleted: ${error.message}`);
  refreshSite();
  redirect("/admin/projects");
}

export async function saveProfile(_: FormState, form: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const parsed = profileSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    return { errors: fieldErrors(parsed.error), message: "Some fields need another look." };
  }
  const { error } = await supabase.from("profile").upsert({ id: 1, ...parsed.data });
  if (error) return { message: `Not saved: ${error.message}` };
  refreshSite();
  return { saved: true };
}
