import { z } from "zod";
import { TOPICS } from "@/content/topics";
import { SUPABASE_URL } from "@/lib/env";

const text = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is needed.`)
    .max(max, `${label} can be ${max} characters at most.`);

export const contactSchema = z.object({
  name: text("Your name", 100),
  email: z.string().trim().max(200).pipe(z.email("Check the email address, it looks incomplete.")),
  topic: z.enum(TOPICS, "Choose what this is about."),
  body: z
    .string()
    .trim()
    .min(10, "Write a sentence or two about what you need.")
    .max(4000, "Keep it under 4,000 characters."),
});

const optionalLink = z
  .string()
  .trim()
  .transform((value) => value || null)
  .pipe(z.url({ protocol: /^https?$/, error: "Use a full link that starts with https://" }).nullable());

/** Only files next/image is allowed to load: our own, or our storage bucket. */
const mediaLink = z
  .string()
  .trim()
  .transform((value) => value || null)
  .refine(
    (value) =>
      value === null ||
      /^\/[\w][\w./-]*$/.test(value) ||
      (SUPABASE_URL !== "" && value.startsWith(`${SUPABASE_URL}/storage/v1/object/public/media/`)),
    "Upload the file here, or use a path from the public folder such as /projects/name.webp.",
  );

const lines = (max: number) =>
  z.string().transform((value) =>
    value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, max),
  );

const checkbox = z.preprocess((value) => value === "on", z.boolean());

export const projectSchema = z.object({
  title: text("Title", 80),
  slug: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small letters, numbers and single dashes, such as naba-erp."),
  tagline: text("One-line description", 140),
  summary: text("Summary", 400),
  body: z.string().trim().max(8000),
  year: z.coerce.number("Enter a year.").int().min(2000, "Enter a year.").max(2100, "Enter a year."),
  status: z.enum(["live", "in_progress", "completed"]),
  stack: lines(20),
  highlights: lines(12),
  cover_url: mediaLink,
  live_url: optionalLink,
  repo_url: optionalLink,
  featured: checkbox,
  published: checkbox,
  sort_order: z.coerce.number("Enter a number.").int().min(0).max(9999),
});

export const profileSchema = z.object({
  name: text("Name", 80),
  role: text("Role", 120),
  headline: text("Headline", 140),
  intro: text("Intro", 400),
  about: text("About", 3000),
  location: text("Location", 80),
  email: z.string().trim().max(200).pipe(z.email("Check the email address.")),
  available: checkbox,
  github_url: z.url({ protocol: /^https$/, error: "Use a full link that starts with https://" }),
  linkedin_url: z.url({ protocol: /^https$/, error: "Use a full link that starts with https://" }),
  cv_url: mediaLink,
});

export type FieldErrors = Record<string, string | undefined>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) out[String(issue.path[0])] ??= issue.message;
  return out;
}
