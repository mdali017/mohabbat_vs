import "server-only";
import { cache } from "react";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { profile as bundledProfile } from "@/content/profile";
import { projects as bundledProjects } from "@/content/projects";
import { hasSupabase } from "@/lib/env";
import { publicClient } from "@/lib/supabase/public";
import type { Profile, Project } from "@/lib/types";

const PROJECT_COLUMNS =
  "slug,title,tagline,summary,body,year,status,stack,highlights,cover_url,live_url,repo_url,featured,published,sort_order,updated_at";
const PROFILE_COLUMNS =
  "name,role,headline,intro,about,location,email,available,github_url,linkedin_url,cv_url";

/**
 * A failed read during the build uses the bundled content, so a deploy still
 * works before the tables exist. On a running site it throws instead: Next.js
 * then keeps serving the last good page.
 */
function onReadError<T>(what: string, message: string, fallback: T): T {
  if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD || process.env.NODE_ENV === "development") {
    console.warn(`[data] Could not read ${what} from Supabase, using bundled content: ${message}`);
    return fallback;
  }
  throw new Error(`Could not read ${what}: ${message}`);
}

export const getProjects = cache(async (): Promise<Project[]> => {
  if (!hasSupabase) return bundledProjects;
  const { data, error } = await publicClient()
    .from("projects")
    .select(PROJECT_COLUMNS)
    .eq("published", true)
    .order("sort_order")
    .order("year", { ascending: false });
  if (error) return onReadError("projects", error.message, bundledProjects);
  return data as Project[];
});

export const getProject = cache(async (slug: string) =>
  (await getProjects()).find((project) => project.slug === slug),
);

export const getProfile = cache(async (): Promise<Profile> => {
  if (!hasSupabase) return bundledProfile;
  const { data, error } = await publicClient()
    .from("profile")
    .select(PROFILE_COLUMNS)
    .eq("id", 1)
    .maybeSingle();
  if (error) return onReadError("profile", error.message, bundledProfile);
  return (data as Profile | null) ?? bundledProfile;
});
