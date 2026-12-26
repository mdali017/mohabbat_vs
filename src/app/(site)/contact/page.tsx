import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { getProfile } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  path: "/contact",
  description:
    "Write to Mohabbat Ali, full-stack developer in Dhaka, about a business system, an online store, a dashboard or a job. Bangla and English both work.",
});

export default async function ContactPage() {
  const profile = await getProfile();
  const link = "flex min-h-12 items-center gap-3 border-t border-line font-medium text-strong hover:text-accent";
  return (
    <div className="page grid gap-12 py-12 lg:py-16 @4xl:min-h-[var(--pane)] @4xl:grid-cols-12 @4xl:gap-14">
      <div className="@4xl:col-span-5">
        <h1 className="display text-[clamp(2.4rem,5.6cqw,4rem)]">Tell me what is slowing you down</h1>
        <p className="mt-5 max-w-[30rem] text-lg text-muted">
          A spreadsheet that has grown too big, an app nobody wants to touch, or an idea with no code yet. Describe it in your own words, in Bangla or English.
        </p>
        <div className="mt-8 max-w-[30rem] border-b border-line">
          <a href={`mailto:${profile.email}`} className={link}><Mail size={17} className="text-accent" aria-hidden="true" /> {profile.email}</a>
          <a href={profile.linkedin_url} target="_blank" rel="me noopener" className={link}><ArrowUpRight size={17} className="text-accent" aria-hidden="true" /> LinkedIn</a>
          <a href={profile.github_url} target="_blank" rel="me noopener" className={link}><ArrowUpRight size={17} className="text-accent" aria-hidden="true" /> GitHub</a>
        </div>
      </div>
      <div className="@4xl:col-span-7"><ContactForm /></div>
    </div>
  );
}
