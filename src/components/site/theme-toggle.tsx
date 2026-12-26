"use client";

import { Moon, Sun } from "lucide-react";

/** Used in the admin. The public site has the same switch in its editor frame. */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "day" ? "night" : "day";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing can block storage. The switch still works for this visit.
    }
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between Night and Day" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-current/10">
      <Sun size={19} className="night-only" aria-hidden="true" />
      <Moon size={19} className="day-only" aria-hidden="true" />
    </button>
  );
}
