import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/data";
import { SITE_URL } from "@/lib/env";
import { absolute } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const latest = projects.map((project) => project.updated_at).sort().at(-1);
  return [
    { url: SITE_URL, lastModified: latest, images: [absolute("/engineer.webp"), absolute("/mohabbat-ali.webp")] },
    ...["/about", "/stack", "/services", "/projects", "/contact"].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: latest })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: project.updated_at,
      ...(project.cover_url && { images: [absolute(project.cover_url)] }),
    })),
  ];
}
