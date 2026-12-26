import Link from "next/link";
import { AdminNav } from "@/components/admin/admin-nav";
import { LogoMark } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { supabase } = await requireAdmin();
  const { count } = await supabase
    .from("messages")
    .select("id", { count: "exact", head: true })
    .is("read_at", null);

  return (
    <>
      <header className="border-b border-line bg-raised">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
          <Link href="/" className="flex min-h-11 items-center gap-2.5 font-bold"><LogoMark /> View site</Link>
          <AdminNav unread={count ?? 0} />
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <form action={signOut}>
              <button type="submit" className="min-h-11 rounded-lg px-3 font-medium hover:bg-current/10">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      <main className="shell py-10 lg:py-14">{children}</main>
    </>
  );
}
