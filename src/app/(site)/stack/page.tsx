import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { StackJourney } from "@/components/scene/stack-journey";
import { StackPoster } from "@/components/scene/stack-poster";
import { NextFile } from "@/components/site/next-file";
import { layers } from "@/content/stack";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Skills and tools",
  path: "/stack",
  description:
    "The tools Mohabbat Ali builds with: Next.js, React and TypeScript on screen, Node.js, Express and FastAPI behind it, PostgreSQL, Supabase and MongoDB underneath.",
});

export default function StackPage() {
  return (
    <>
      <StackJourney poster={<StackPoster />}>
        <section data-panel className="page relative flex min-h-[var(--pane)] flex-col pt-10 @4xl:justify-center @4xl:pt-0">
          <div className="@4xl:w-[46%]">
            <h1 className="display text-[clamp(2.5rem,6.4cqw,4.8rem)]">Every app is a stack of three things</h1>
            <p className="mt-5 max-w-[32rem] text-lg text-muted">
              What people see, what decides, and what remembers. I build all three. Scroll to take the stack apart.
            </p>
            <a href="#interface" className="btn btn-primary mt-7">Open it up <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          {/* Phones: room for the stack, which the 3D scene lines up with. */}
          <div data-stage className="relative min-h-[19rem] grow @4xl:hidden">
            <div className="absolute inset-0 py-6 transition-opacity duration-500 group-data-[mode=ready]/journey:opacity-0"><StackPoster /></div>
          </div>
        </section>
        {layers.map((layer) => (
          <section
            key={layer.id}
            id={layer.id}
            data-panel
            aria-labelledby={`layer-${layer.id}`}
            className="relative flex min-h-[var(--pane)] items-end pt-[43svh] group-data-[mode=flat]/journey:min-h-0 group-data-[mode=flat]/journey:pt-12 @4xl:items-center @4xl:pt-0 @4xl:group-data-[mode=flat]/journey:min-h-[var(--pane)] @4xl:group-data-[mode=flat]/journey:pt-0"
          >
            <div className="page w-full bg-editor pt-5 pb-10 @4xl:bg-transparent @4xl:py-16">
              <div className="@4xl:w-[46%]">
                <h2 id={`layer-${layer.id}`} className="display text-[clamp(1.9rem,4.2cqw,3.2rem)]">{layer.title}</h2>
                <p className="mt-3 max-w-[32rem] text-muted @4xl:mt-4 @4xl:text-lg">{layer.text}</p>
                <dl className="mt-5 @4xl:mt-7">
                  {layer.tools.map(({ name, proof }) => (
                    <div key={name} className="grid gap-x-6 border-t border-line py-2.5 @2xl:grid-cols-[1fr_1.1fr] @4xl:py-3">
                      <dt className="font-semibold text-strong">{name}</dt>
                      <dd className="font-mono text-[0.84rem] leading-7 text-muted">{proof}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        ))}
      </StackJourney>
      <NextFile href="/projects" name="index.ts" text="See what I built with it" />
    </>
  );
}
