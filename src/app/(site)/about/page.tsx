import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { NextFile } from "@/components/site/next-file";
import { Plates } from "@/components/site/plates";
import { getProfile } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  path: "/about",
  description:
    "Mohabbat Ali is a full-stack developer in Dhaka who came to software from zoology. Read how he works, what he studied and which languages he speaks.",
});

export default async function AboutPage() {
  const profile = await getProfile();
  const facts = [
    ["Lives in", profile.location],
    ["Speaks", "Bangla and English"],
    ["Learned to code", "Complete Web Development, Programming Hero, 2023"],
    ["Studied", "Zoology, Dhaka College, from 2021"],
  ];
  return (
    <>
      <article className="page overflow-x-clip py-12 lg:py-16">
        <h1 className="display max-w-[15ch] text-[clamp(2.4rem,6cqw,4.4rem)]">From zoology to systems that count money</h1>
        <div className="mt-10 grid gap-12 lg:mt-14 @4xl:grid-cols-12 @4xl:gap-14">
          <div className="@4xl:col-span-7">
            <div className="grid max-w-[40rem] gap-5 text-[1.1rem]">
              {profile.about.split(/\n\s*\n/).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.github_url} target="_blank" rel="me noopener" className="btn btn-primary">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href={profile.linkedin_url} target="_blank" rel="me noopener" className="btn btn-quiet">LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
              {profile.cv_url && <a href={profile.cv_url} target="_blank" rel="noopener" className="btn btn-quiet"><FileText size={17} aria-hidden="true" /> Read my CV</a>}
            </div>
          </div>
          <div className="@4xl:col-span-5">
            <Plates className="mx-auto max-w-[24rem]">
              <div className="flex aspect-[4/5] items-end justify-center bg-[#2f3d73]">
                <Image
                  src="/mohabbat-ali.webp"
                  alt={`${profile.name} smiling, arms folded, in a cream shirt`}
                  width={624}
                  height={1120}
                  sizes="380px"
                  className="h-[94%] w-auto max-w-none object-cover object-top"
                />
              </div>
            </Plates>
            <dl className="mt-8">
              {facts.map(([term, value]) => (
                <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-line py-3">
                  <dt className="font-mono text-[0.84rem] leading-7 text-muted">{term}</dt>
                  <dd className="text-strong">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </article>
      <NextFile href="/services" name="services.ts" text="What you can hand to me" />
    </>
  );
}
