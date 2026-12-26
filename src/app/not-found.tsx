import type { Metadata } from "next";
import Link from "next/link";
import { StackPoster } from "@/components/scene/stack-poster";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-5 py-16 text-center">
      <div>
        <div className="mx-auto h-64 w-64"><StackPoster /></div>
        <h1 className="display mt-8 text-4xl sm:text-5xl">This page is not here</h1>
        <p className="mt-4 text-muted">The link may be old, or the address has a typing mistake.</p>
        <div className="mt-8 flex justify-center gap-3.5">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/projects" className="btn btn-quiet">See all projects</Link>
        </div>
      </div>
    </main>
  );
}
