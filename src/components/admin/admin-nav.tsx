"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminNav({ unread }: { unread: number }) {
  const pathname = usePathname();
  const links = [
    { href: "/admin", label: unread ? `Messages (${unread} new)` : "Messages", on: pathname === "/admin" },
    { href: "/admin/projects", label: "Projects", on: pathname.startsWith("/admin/projects") },
    { href: "/admin/profile", label: "Profile", on: pathname === "/admin/profile" },
  ];
  return (
    <nav aria-label="Admin" className="order-last flex w-full gap-1 md:order-none md:w-auto">
      {links.map(({ href, label, on }) => (
        <Link
          key={href}
          href={href}
          aria-current={on ? "page" : undefined}
          className={`flex min-h-11 items-center rounded-lg px-3.5 font-medium ${on ? "bg-accent text-on-accent" : "hover:bg-current/10"}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
