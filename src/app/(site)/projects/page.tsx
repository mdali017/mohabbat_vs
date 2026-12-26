import type { Metadata } from "next";
import Link from "next/link";
import { NextFile } from "@/components/site/next-file";
import { Plates } from "@/components/site/plates";
import { ProjectCover } from "@/components/site/project-cover";
import { ProjectMeta } from "@/components/site/project-meta";
import { getProjects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  path: "/projects",
  description:
    "ERP, commerce, booking and analytics software built by Mohabbat Ali with Next.js, Node.js, FastAPI, PostgreSQL and Supabase.",
});

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <div className="page overflow-x-clip py-12 lg:py-16">
        <h1 className="display text-[clamp(2.4rem,6cqw,4.4rem)]">All projects</h1>
        <p className="mt-5 max-w-[38rem] text-lg text-muted">
          Business systems first, then stores, tools and the projects I learned on. Each page explains what the thing does and how it is built.
        </p>
        {projects.length === 0 && <p className="mt-16 text-lg">Nothing is published yet. Please check back soon.</p>}
        <div className="mt-14 grid gap-x-10 gap-y-14 @2xl:grid-cols-2 lg:mt-16 lg:gap-y-20">
          {projects.map((project, i) => (
            <article key={project.slug}>
              <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block">
                <Plates hover className={i > 1 ? "assemble" : ""}>
                  <ProjectCover project={project} sizes="(min-width: 768px) 560px, 92vw" />
                </Plates>
              </Link>
              <div className="mt-6">
                <ProjectMeta project={project} />
                <h2 className="display-sm mt-2 text-2xl">
                  <Link href={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>
                </h2>
                <p className="mt-2 max-w-[34rem] text-muted">{project.tagline}.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <NextFile href="/contact" name="contact.sh" text="Start one of your own" />
    </>
  );
}
