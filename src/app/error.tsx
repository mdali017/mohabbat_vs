"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-svh place-items-center px-5 text-center">
      <div>
        <h1 className="display text-4xl sm:text-5xl">This page did not load</h1>
        <p className="mt-4 text-muted">Something failed on the server. Trying again usually works.</p>
        <button type="button" onClick={reset} className="btn btn-primary mt-8">Try again</button>
      </div>
    </main>
  );
}
