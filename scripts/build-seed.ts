// Writes supabase/seed.sql from src/content, so the two never drift apart.
// Run: npm run seed:build
import { writeFileSync } from "node:fs";
import { profile } from "../src/content/profile.ts";
import { projects } from "../src/content/projects.ts";

type Value = string | number | boolean | null | string[];

const sql = (value: Value): string => {
  if (value === null) return "null";
  if (Array.isArray(value)) return `array[${value.map(sql).join(", ")}]::text[]`;
  if (typeof value === "string") return `'${value.replaceAll("'", "''")}'`;
  return String(value);
};

const row = (record: Record<string, Value>) => ({
  columns: Object.keys(record).join(", "),
  values: Object.values(record).map(sql).join(",\n   "),
});

const p = row({ id: 1, ...profile });
const out = [
  "-- Made by scripts/build-seed.ts from src/content. Do not edit by hand.",
  "-- Run once, after migrations/0001_portfolio.sql. Safe to run again: it never overwrites.",
  "",
  `insert into public.profile (${p.columns})\nvalues (${p.values})\non conflict (id) do nothing;`,
  ...projects.map((project) => {
    const r = row(project);
    return `insert into public.projects (${r.columns})\nvalues (${r.values})\non conflict (slug) do nothing;`;
  }),
  "",
].join("\n\n");

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), out);
console.log(`supabase/seed.sql: 1 profile, ${projects.length} projects`);
