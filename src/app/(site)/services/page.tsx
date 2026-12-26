import type { Metadata } from "next";
import Link from "next/link";
import { NextFile } from "@/components/site/next-file";
import { services } from "@/content/services";
import { getProjects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  path: "/services",
  description:
    "Business systems and ERP, online stores, dashboards and booking software, built by a full-stack developer in Dhaka for clients in Bangladesh and abroad.",
});

export default async function ServicesPage() {
  const projects = await getProjects();
  return (
    <>
      <div className="page py-12 lg:py-16">
        <h1 className="display text-[clamp(2.4rem,6cqw,4.4rem)]">What you can hand to me</h1>
        <p className="mt-5 max-w-[36rem] text-lg text-muted">
          Four kinds of work I know well. Each one links to a project where I have done it before.
        </p>
        <ul className="mt-12 border-b border-line lg:mt-16">
          {services.map(({ title, text, example }) => {
            const project = projects.find(({ slug }) => slug === example);
            return (
              <li key={title} className="rise grid gap-x-10 gap-y-2.5 border-t border-line py-8 @4xl:grid-cols-12 @4xl:py-10">
                <h2 className="display-sm text-2xl @4xl:col-span-4 @4xl:text-3xl">{title}</h2>
                <p className="max-w-[36rem] text-lg text-muted @4xl:col-span-5">{text}</p>
                {project && (
                  <p className="@4xl:col-span-3 @4xl:text-right">
                    <Link href={`/projects/${project.slug}`} className="text-link inline-block py-1">{project.title}</Link>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <NextFile href="/contact" name="contact.sh" text="Tell me what you need" />
    </>
  );
}
