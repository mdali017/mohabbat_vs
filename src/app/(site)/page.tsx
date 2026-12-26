import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Play, UserRound } from "lucide-react";
import { FloatingStack } from "@/components/scene/floating-stack";
import { StackPoster } from "@/components/scene/stack-poster";
import { EngineerScene } from "@/components/site/engineer-scene";
import { NextFile } from "@/components/site/next-file";
import { Plates } from "@/components/site/plates";
import { ProjectCover } from "@/components/site/project-cover";
import { ProjectMeta } from "@/components/site/project-meta";
import { getProfile, getProjects } from "@/lib/data";
import { homeGraph, JsonLd } from "@/lib/seo";
import type { Profile, Project } from "@/lib/types";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);
  return (
    <>
      <JsonLd data={homeGraph(profile, projects)} />
      <Hero profile={profile} projectCount={projects.length} />
      <Work featured={projects.filter((project) => project.featured)} others={projects.filter((project) => !project.featured)} />
      <NextFile href="/stack" name="stack.yaml" text="See the tools behind the work" />
    </>
  );
}

function Hero({ profile, projectCount }: { profile: Profile; projectCount: number }) {
  const [first, ...rest] = profile.name.split(" ");
  const external = "btn btn-quiet !min-h-11 !px-3.5 text-[0.92rem] font-medium";
  return (
    <section aria-label="Introduction" className="relative">
      <div className="relative h-[52svh] min-h-[21rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%]">
        <EngineerScene
          alt={`${profile.name}, arms folded and smiling, in a dark workspace with code on a monitor and a server rack behind`}
          front={<FloatingStack poster={<StackPoster />} />}
        />
      </div>
      <div className="page relative -mt-14 flex flex-col justify-center pb-16 lg:mt-0 lg:min-h-[var(--pane)] lg:py-12">
        <div className="lg:w-[46%]">
          <h1>
            <span className="display block text-[clamp(2.9rem,7.4cqw,5.4rem)]">
              {first} <span className="text-accent">{rest.join(" ")}</span>
            </span>{" "}
            <span className="mt-4 block font-mono text-[0.95rem] font-medium text-accent">
              #{profile.role.toLowerCase().replaceAll(" ", "-")}
            </span>
          </h1>
          <p className="mt-6 text-[1.45rem] leading-snug font-semibold text-strong lg:text-[1.65rem]">{profile.headline}</p>
          <p className="mt-3 max-w-[33rem] text-[1.05rem] text-muted">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary"><Play size={15} fill="currentColor" aria-hidden="true" /> Projects</Link>
            <Link href="/about" className="btn btn-quiet"><UserRound size={16} aria-hidden="true" /> About me</Link>
            <Link href="/contact" className="btn btn-quiet"><Mail size={16} aria-hidden="true" /> Contact</Link>
          </div>

          <dl className="mt-8 grid max-w-[27rem] grid-cols-2 gap-3">
            {[[String(projectCount), "projects here"], ["150+", "public repositories"]].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end rounded-lg border border-line bg-raised/85 px-4 py-3.5 backdrop-blur">
                <dt className="font-mono text-[0.76rem] text-muted">{label}</dt>
                <dd className="text-[1.7rem] leading-none font-bold text-strong tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-3 flex flex-wrap gap-3">
            <a href={profile.github_url} target="_blank" rel="me noopener" className={external}><ArrowUpRight size={15} aria-hidden="true" /> GitHub</a>
            <a href={profile.linkedin_url} target="_blank" rel="me noopener" className={external}><ArrowUpRight size={15} aria-hidden="true" /> LinkedIn</a>
            {profile.cv_url && <a href={profile.cv_url} target="_blank" rel="noopener" className={external}><ArrowUpRight size={15} aria-hidden="true" /> CV</a>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Work({ featured, others }: { featured: Project[]; others: Project[] }) {
  return (
    <section aria-labelledby="work-title" className="page overflow-x-clip border-t border-line py-20 lg:py-28">
      <h2 id="work-title" className="display max-w-[17ch] text-[clamp(2.1rem,4.6cqw,3.5rem)]">Systems, stores and a few good tools</h2>

      <div className="mt-12 grid gap-20 lg:mt-16 lg:gap-24">
        {featured.slice(0, 2).map((project, i) => (
          <article key={project.slug} className="grid items-center gap-8 @4xl:grid-cols-12 @4xl:gap-12">
            <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className={`@4xl:col-span-7 ${i % 2 ? "@4xl:order-2" : ""}`}>
              <Plates hover className="assemble"><ProjectCover project={project} sizes="(min-width: 1024px) 620px, 92vw" /></Plates>
            </Link>
            <div className="@4xl:col-span-5">
              <ProjectMeta project={project} />
              <h3 className="display-sm mt-2.5 text-3xl lg:text-4xl">
                <Link href={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>
              </h3>
              <p className="mt-3.5 text-[1.05rem] text-muted">{project.summary}</p>
              <p className="mt-4 font-mono text-[0.84rem] text-violet">{project.stack.slice(0, 5).join(", ")}</p>
              <Link href={`/projects/${project.slug}`} className="text-link mt-4 inline-block py-2">How {project.title} works</Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 grid gap-x-10 gap-y-14 @2xl:grid-cols-2 lg:mt-24 lg:gap-y-20">
        {featured.slice(2).map((project) => (
          <article key={project.slug}>
            <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block">
              <Plates hover className="assemble"><ProjectCover project={project} sizes="(min-width: 768px) 500px, 92vw" /></Plates>
            </Link>
            <div className="mt-5">
              <ProjectMeta project={project} />
              <h3 className="display-sm mt-1.5 text-2xl">
                <Link href={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>
              </h3>
              <p className="mt-1.5 max-w-[34rem] text-muted">{project.tagline}.</p>
            </div>
          </article>
        ))}
      </div>

      {others.length > 0 && (
        <div className="mt-20 lg:mt-24">
          <h3 className="display-sm text-2xl">Earlier work</h3>
          <ul className="mt-5 border-b border-line">
            {others.map((project) => (
              <li key={project.slug} className="border-t border-line">
                <Link href={`/projects/${project.slug}`} className="grid gap-x-8 gap-y-0.5 py-4 hover:text-accent @2xl:grid-cols-[13rem_1fr_auto] @2xl:items-baseline">
                  <span className="text-lg font-semibold text-strong">{project.title}</span>
                  <span className="text-muted">{project.tagline}</span>
                  <span className="font-mono text-[0.84rem] text-muted tabular-nums">{project.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
