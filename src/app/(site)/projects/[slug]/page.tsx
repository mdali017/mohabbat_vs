import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { NextFile } from "@/components/site/next-file";
import { Plates } from "@/components/site/plates";
import { ProjectCover } from "@/components/site/project-cover";
import { ProjectMeta } from "@/components/site/project-meta";
import { getProfile, getProject, getProjects } from "@/lib/data";
import { projectFileName } from "@/lib/files";
import { clip, JsonLd, projectGraph } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  const description = clip(project.summary);
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description,
    keywords: project.stack,
    alternates: { canonical: url },
    openGraph: { type: "article", title: project.title, description, url, modifiedTime: project.updated_at },
    twitter: { card: "summary_large_image", title: project.title, description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const [project, projects, profile] = await Promise.all([getProject(slug), getProjects(), getProfile()]);
  if (!project) notFound();
  const next = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];

  return (
    <article className="overflow-x-clip">
      <JsonLd data={projectGraph(project, profile)} />
      <div className="page pt-8 lg:pt-10">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 font-medium text-muted hover:text-accent">
          <ArrowLeft size={18} aria-hidden="true" /> All projects
        </Link>
        <div className="mt-6 grid gap-x-12 gap-y-7 @4xl:grid-cols-12 @4xl:items-end">
          <div className="@4xl:col-span-8">
            <ProjectMeta project={project} />
            <h1 className="display mt-4 text-[clamp(2.4rem,6.4cqw,4.8rem)]">{project.title}</h1>
            <p className="mt-5 max-w-[40rem] text-xl text-muted">{project.tagline}.</p>
          </div>
          {(project.live_url || project.repo_url) && (
            <div className="flex flex-wrap gap-3.5 @4xl:col-span-4 @4xl:justify-end">
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener" className="btn btn-primary">
                  Open the site <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
              {project.repo_url && (
                <a href={project.repo_url} target="_blank" rel="noopener" className="btn btn-quiet">
                  Read the code <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
        <Plates className="mt-10 lg:mt-12">
          <ProjectCover project={project} sizes="(min-width: 1024px) 70vw, 92vw" priority />
        </Plates>
      </div>

      <div className="page grid gap-14 py-16 @4xl:grid-cols-12 @4xl:gap-14 lg:py-24">
        <div className="grid content-start gap-6 text-lg @4xl:col-span-7">
          <p className="display-sm text-2xl !leading-snug text-strong">{project.summary}</p>
          {project.body.split(/\n\s*\n/).filter(Boolean).map((paragraph) => (
            <p key={paragraph} className="max-w-[42rem] text-muted">{paragraph}</p>
          ))}
        </div>
        <div className="grid content-start gap-10 @4xl:col-span-5">
          {project.highlights.length > 0 && (
            <section>
              <h2 className="text-lg font-bold">What it does</h2>
              <ul className="mt-3">
                {project.highlights.map((item) => (
                  <li key={item} className="border-t border-line py-3.5">{item}</li>
                ))}
              </ul>
            </section>
          )}
          {project.stack.length > 0 && (
            <section>
              <h2 className="text-lg font-bold">Built with</h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-lg border border-line bg-raised px-3 py-1 font-mono text-[0.84rem]">{item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {next && next.slug !== slug && <NextFile href={`/projects/${next.slug}`} name={projectFileName(next)} text={next.title} />}
    </article>
  );
}
