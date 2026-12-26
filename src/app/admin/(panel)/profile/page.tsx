import { ProfileForm } from "@/components/admin/profile-form";
import { profile as bundled } from "@/content/profile";
import { requireAdmin } from "@/lib/auth";
import type { Profile } from "@/lib/types";

export default async function AdminProfilePage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("profile").select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error(`Could not load the profile: ${error.message}`);
  return (
    <>
      <h1 className="display-sm text-4xl">Profile</h1>
      <ProfileForm profile={(data as Profile | null) ?? bundled} />
    </>
  );
}
