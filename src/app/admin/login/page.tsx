import { LogoMark } from "@/components/site/logo";
import { LoginForm } from "@/components/admin/login-form";
import { hasSupabase } from "@/lib/env";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ reason?: string }> }) {
  const { reason } = await searchParams;
  return (
    <main className="grid min-h-svh place-items-center px-5 py-12">
      <div className="w-full max-w-md rounded-xl border border-line bg-raised p-7 sm:p-9">
        <LogoMark className="h-10 w-10" />
        <h1 className="display-sm mt-5 text-3xl">Sign in to edit the site</h1>
        {hasSupabase ? (
          <LoginForm notice={reason === "not-admin" ? "This account is not an admin of this site." : undefined} />
        ) : (
          <div className="mt-4 grid gap-3 text-muted">
            <p>The admin needs a database, and Supabase is not connected yet. The public site works without it.</p>
            <p>Follow “Connect Supabase” in README.md, then restart the server.</p>
          </div>
        )}
      </div>
    </main>
  );
}
