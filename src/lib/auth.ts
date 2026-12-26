import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { hasSupabase } from "@/lib/env";
import { sessionClient } from "@/lib/supabase/server";

/**
 * Every admin page and every admin action calls this first.
 * Sends anyone who is not an admin to the sign-in page.
 */
export const requireAdmin = cache(async () => {
  if (!hasSupabase) redirect("/admin/login");

  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/admin/login");

  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error || !isAdmin) redirect("/admin/login?reason=not-admin");

  return { supabase, user: data.user };
});
