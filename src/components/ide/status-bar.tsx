"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GitBranch } from "lucide-react";
import type { Profile } from "@/lib/types";

const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" });

export function StatusBar({ profile, language }: { profile: Profile; language: string }) {
  const [time, setTime] = useState("");
  const [line, setLine] = useState(1);

  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    const first = requestAnimationFrame(tick);
    const id = setInterval(tick, 15_000);
    const scroll = () => setLine(Math.floor(window.scrollY / 28) + 1);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 flex h-[var(--bottom)] items-center justify-between border-t border-line bg-title font-mono text-[0.72rem] text-muted">
      <div className="flex h-full items-center">
        <a href={profile.github_url} target="_blank" rel="me noopener" className="flex h-full items-center gap-1.5 bg-accent px-3 font-semibold text-on-accent">
          <GitBranch size={13} aria-hidden="true" /> GitHub
        </a>
        {profile.available && (
          <Link href="/contact" className="flex h-full items-center gap-2 px-3 hover:bg-raised-2 hover:text-strong">
            <span className="h-2 w-2 rounded-full bg-green" aria-hidden="true" /> Open for projects
          </Link>
        )}
      </div>
      <div className="flex h-full items-center">
        <span className="hidden px-3 tabular-nums md:block" aria-hidden="true">Ln {line}</span>
        <span className="hidden px-3 md:block">{language}</span>
        <span className="px-3 tabular-nums">{time && `Dhaka ${time}`}</span>
      </div>
    </footer>
  );
}
