import type { Metadata } from "next";
import { SITE_URL } from "@/lib/env";
import type { Profile, Project } from "@/lib/types";

export const absolute = (path: string) => (/^https?:/.test(path) ? path : `${SITE_URL}${path}`);

/** Cuts at a word so search results never end mid-word. */
export function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,.;:]$/, "")}…`;
}

/** src/app/opengraph-image.png. Pages with their own openGraph block must name it again. */
const SHARE_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Mohabbat Ali, full-stack developer" };

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const PERSON_ID = `${SITE_URL}/#person`;

export function homeGraph(profile: Profile, projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#page`,
        url: SITE_URL,
        name: `${profile.name}, ${profile.role}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: profile.name,
        alternateName: ["Md Mohabbat Ali", "mdali017"],
        jobTitle: profile.role,
        description: profile.intro,
        url: SITE_URL,
        image: absolute("/mohabbat-ali.webp"),
        email: `mailto:${profile.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
        knowsLanguage: ["bn", "en"],
        knowsAbout: [...new Set(projects.flatMap((project) => project.stack))],
        sameAs: [profile.github_url, profile.linkedin_url],
      },
    ],
  };
}

export function projectGraph(project: Project, profile: Profile) {
  const url = `${SITE_URL}/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        headline: project.tagline,
        description: project.summary,
        url,
        dateCreated: String(project.year),
        dateModified: project.updated_at,
        keywords: project.stack.join(", "),
        author: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: SITE_URL },
        ...(project.cover_url && { image: absolute(project.cover_url) }),
        ...(project.live_url && { sameAs: project.live_url }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}
