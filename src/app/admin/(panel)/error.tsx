"use client";

export default function PanelError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert">
      <h1 className="display-sm text-3xl">That did not work</h1>
      <p className="mt-3 max-w-[40rem] text-muted">
        Supabase refused or did not answer. Check that the project is running and that supabase/migrations/0001_portfolio.sql has been run.
      </p>
      {process.env.NODE_ENV === "development" && <p className="mt-3 text-muted">{error.message}</p>}
      <button type="button" onClick={reset} className="btn btn-primary mt-6">Try again</button>
    </div>
  );
}
