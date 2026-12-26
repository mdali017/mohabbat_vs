"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronRight, Files, FolderGit2, Mail, Menu, Moon, Search, SquareTerminal, Sun, X } from "lucide-react";
import { extension, LANGUAGE, type SiteFile } from "@/lib/files";
import type { Profile } from "@/lib/types";
import { Explorer } from "./explorer";
import { FileIcon } from "./file-icon";
import { Minimap } from "./minimap";
import { Palette, type Command } from "./palette";
import { StatusBar } from "./status-bar";
import { Terminal } from "./terminal";

type Theme = "night" | "day";

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Private browsing can block storage. The switch still works for this visit.
  }
};
const flipTheme = () => applyTheme(document.documentElement.dataset.theme === "day" ? "night" : "day");

/** The editor around every page. Explorer, tabs, menus and terminal all lead to real pages. */
export function Workbench({ files, profile, children }: { files: SiteFile[]; profile: Profile; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const drawer = useRef<HTMLDialogElement>(null);
  const [sidebar, setSidebar] = useState(true);
  const [palette, setPalette] = useState(false);
  const [terminal, setTerminal] = useState(false);

  // Tabs: a page gets one when you visit it. Closing the current tab moves on first.
  const [tabs, setTabs] = useState({ open: [...new Set(["/", pathname])], seen: pathname, drop: "" });
  if (tabs.seen !== pathname) {
    const kept = tabs.open.filter((href) => href !== tabs.drop);
    setTabs({ open: kept.includes(pathname) ? kept : [...kept, pathname], seen: pathname, drop: "" });
  }
  const closeTab = (href: string) => {
    if (href !== pathname) {
      setTabs({ ...tabs, open: tabs.open.filter((item) => item !== href) });
      return;
    }
    const i = tabs.open.indexOf(href);
    const next = tabs.open[i - 1] ?? tabs.open[i + 1] ?? "/";
    if (next === href) return;
    setTabs({ ...tabs, drop: href });
    router.push(next);
  };

  const current = files.find((file) => file.href === pathname) ?? files[0];
  const openFiles = tabs.open.flatMap((href) => files.find((file) => file.href === href) ?? []);
  const go = useCallback((href: string) => router.push(href), [router]);

  const actions: Record<"view" | "go", Command[]> = useMemo(
    () => ({
      view: [
        { id: "terminal", label: "Show or hide terminal", hint: "Ctrl `", run: () => setTerminal((on) => !on) },
        { id: "sidebar", label: "Show or hide sidebar", hint: "Ctrl B", run: () => setSidebar((on) => !on) },
        { id: "theme", label: "Switch between Night and Day", run: flipTheme },
      ],
      go: [
        { id: "github", label: "Open GitHub", run: () => window.open(profile.github_url, "_blank", "noopener") },
        { id: "linkedin", label: "Open LinkedIn", run: () => window.open(profile.linkedin_url, "_blank", "noopener") },
        { id: "email", label: `Email ${profile.email}`, run: () => { window.location.href = `mailto:${profile.email}`; } },
      ],
    }),
    [profile],
  );
  const pages: Command[] = useMemo(
    () => files.map((file) => ({ id: file.href.replaceAll("/", "-") || "home", label: file.label, hint: file.name, run: () => go(file.href) })),
    [files, go],
  );

  useEffect(() => {
    const keys = (event: globalThis.KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return;
      const act = { k: () => setPalette(true), b: () => setSidebar((on) => !on), "`": () => setTerminal((on) => !on) }[event.key.toLowerCase()];
      if (!act) return;
      event.preventDefault();
      act();
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);

  const rail = "grid h-12 w-full place-items-center border-l-2 text-muted hover:text-strong";

  return (
    <div className="ide" data-sidebar={sidebar ? "open" : "closed"}>
      <a href="#page" className="btn btn-primary fixed top-1 left-2 z-[60] -translate-y-20 focus:translate-y-0">Skip to content</a>

      {/* Title bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-13 items-center gap-2 border-b border-line bg-title px-2 text-[0.82rem] lg:h-9 lg:px-3">
        <button type="button" onClick={() => drawer.current?.showModal()} aria-label="Open pages" className="grid h-11 w-11 place-items-center rounded-md lg:hidden">
          <Menu size={21} aria-hidden="true" />
        </button>
        <div className="mr-2 hidden gap-2 lg:flex" aria-hidden="true">
          <i className="h-3 w-3 rounded-full bg-[#f7768e]" /><i className="h-3 w-3 rounded-full bg-[#e0af68]" /><i className="h-3 w-3 rounded-full bg-[#9ece6a]" />
        </div>
        <nav aria-label="Menu bar" className="hidden lg:flex">
          <MenuGroup id="file" label="File" commands={pages} />
          <MenuGroup id="view" label="View" commands={actions.view} />
          <MenuGroup id="go" label="Go" commands={actions.go} />
        </nav>
        <Link href="/" className="font-semibold text-strong lg:hidden">{profile.name}</Link>
        <button
          type="button"
          onClick={() => setPalette(true)}
          className="ml-auto flex h-11 items-center gap-2.5 rounded-md px-3 text-muted hover:text-strong lg:absolute lg:left-1/2 lg:h-6.5 lg:w-[min(26rem,32vw)] lg:-translate-x-1/2 lg:justify-center lg:border lg:border-line lg:bg-panel"
        >
          <Search size={14} className="hidden lg:block" aria-hidden="true" />
          <Search size={20} className="lg:hidden" aria-hidden="true" />
          <span className="sr-only lg:not-sr-only">Search pages</span>
          <kbd className="hidden font-mono text-[0.7rem] lg:inline">Ctrl K</kbd>
        </button>
        <ThemeButton className="h-11 w-11 lg:hidden" />
        <Link href="/contact" className="ml-auto hidden rounded-md bg-accent px-3 py-0.5 font-semibold text-on-accent lg:block">Hire me</Link>
      </header>

      {/* Activity bar */}
      <nav aria-label="Shortcuts" className="fixed top-9 bottom-[var(--bottom)] left-0 z-40 hidden w-12 flex-col justify-between border-r border-line bg-title lg:flex">
        <div>
          <button type="button" onClick={() => setSidebar(!sidebar)} aria-pressed={sidebar} aria-label="Pages sidebar" title="Pages (Ctrl B)" className={`${rail} ${sidebar ? "border-accent !text-strong" : "border-transparent"}`}><Files size={21} strokeWidth={1.6} aria-hidden="true" /></button>
          <button type="button" onClick={() => setPalette(true)} aria-label="Search pages" title="Search (Ctrl K)" className={`${rail} border-transparent`}><Search size={21} strokeWidth={1.6} aria-hidden="true" /></button>
          <Link href="/projects" aria-label="All projects" title="Projects" className={`${rail} ${pathname.startsWith("/projects") ? "border-accent !text-strong" : "border-transparent"}`}><FolderGit2 size={21} strokeWidth={1.6} aria-hidden="true" /></Link>
          <button type="button" onClick={() => setTerminal(!terminal)} aria-pressed={terminal} aria-label="Terminal" title="Terminal (Ctrl `)" className={`${rail} ${terminal ? "border-accent !text-strong" : "border-transparent"}`}><SquareTerminal size={21} strokeWidth={1.6} aria-hidden="true" /></button>
        </div>
        <div>
          <Link href="/contact" aria-label="Contact" title="Contact" className={`${rail} border-transparent`}><Mail size={21} strokeWidth={1.6} aria-hidden="true" /></Link>
          <ThemeButton className={`${rail} border-transparent`} />
        </div>
      </nav>

      {/* Explorer */}
      {sidebar && (
        <aside className="fixed top-9 bottom-[var(--bottom)] left-12 z-30 hidden w-61 overflow-y-auto border-r border-line bg-panel lg:block">
          <p className="truncate px-4 pt-3 pb-2 text-[0.92rem] font-semibold text-strong">{profile.name}</p>
          <Explorer files={files} />
        </aside>
      )}
      <dialog
        ref={drawer}
        aria-label="Pages"
        onClick={(event) => event.target === drawer.current && drawer.current?.close()}
        className="m-0 h-dvh max-h-none w-[min(20rem,86vw)] border-r border-line bg-panel p-0 text-text backdrop:bg-black/60"
      >
        <div className="flex h-13 items-center justify-between border-b border-line pr-2 pl-4">
          <span className="font-semibold text-strong">{profile.name}</span>
          <button type="button" onClick={() => drawer.current?.close()} aria-label="Close pages" className="grid h-11 w-11 place-items-center"><X size={21} aria-hidden="true" /></button>
        </div>
        <div className="py-2"><Explorer files={files} onOpen={() => drawer.current?.close()} /></div>
      </dialog>

      {/* Tabs and breadcrumb */}
      <nav aria-label="Open pages" className="fixed top-9 right-0 left-[var(--side)] z-30 hidden border-b border-line bg-panel lg:block">
        <ul className="flex h-9.5 overflow-x-auto border-b border-line font-mono text-[0.8rem] [scrollbar-width:none]">
          {openFiles.map((file) => {
            const active = file.href === pathname;
            return (
              <li key={file.href} className={`group relative flex shrink-0 items-center border-r border-line ${active ? "bg-editor text-strong" : "text-muted hover:bg-raised"}`}>
                {active && <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" aria-hidden="true" />}
                <Link href={file.href} aria-current={active ? "page" : undefined} className="flex h-full items-center gap-2 pr-1 pl-3.5"><FileIcon name={file.name} />{file.name}</Link>
                <button
                  type="button"
                  onClick={() => closeTab(file.href)}
                  disabled={openFiles.length === 1}
                  aria-label={`Close ${file.name}`}
                  className={`mr-1.5 grid h-6 w-6 place-items-center rounded hover:bg-raised-2 disabled:invisible ${active ? "" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"}`}
                >
                  <X size={13} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
        <p className="flex h-[1.8rem] items-center gap-1 bg-editor px-4 font-mono text-[0.75rem] text-muted" aria-hidden="true">
          {profile.name} <ChevronRight size={12} />
          {current.folder && <>{current.folder} <ChevronRight size={12} /></>}
          <span className="text-text">{current.name}</span>
        </p>
      </nav>

      <main id="page" tabIndex={-1} className="relative mr-[var(--map)] ml-[var(--side)] pt-[var(--top)] pb-[var(--bottom)] outline-none">
        {children}
      </main>

      <Minimap />
      {terminal && <Terminal files={files} profile={profile} go={go} setTheme={applyTheme} onClose={() => setTerminal(false)} />}
      <StatusBar profile={profile} language={LANGUAGE[extension(current.name)] ?? "Text"} />
      {palette && <Palette commands={[...pages, ...actions.view, ...actions.go]} onClose={() => setPalette(false)} />}
    </div>
  );
}

function ThemeButton({ className }: { className: string }) {
  return (
    <button type="button" onClick={flipTheme} aria-label="Switch between Night and Day" title="Night or Day" className={`grid place-items-center rounded-md ${className}`}>
      <Sun size={20} strokeWidth={1.6} className="night-only" aria-hidden="true" />
      <Moon size={20} strokeWidth={1.6} className="day-only" aria-hidden="true" />
    </button>
  );
}

function MenuGroup({ id, label, commands }: { id: string; label: string; commands: Command[] }) {
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  return (
    <>
      <button ref={button} type="button" popoverTarget={`menu-${id}`} className="rounded px-2.5 py-0.5 text-muted hover:bg-raised-2 hover:text-strong">{label}</button>
      <div
        ref={menu}
        id={`menu-${id}`}
        popover="auto"
        onBeforeToggle={() => {
          const box = button.current?.getBoundingClientRect();
          if (box && menu.current) menu.current.style.left = `${box.left}px`;
        }}
        className="fixed top-9 m-0 max-h-[70svh] min-w-64 overflow-y-auto rounded-b-lg border border-line bg-panel p-1.5 text-[0.84rem] text-text shadow-2xl"
      >
        {commands.map((command) => (
          <button key={command.id} type="button" className="menu-item" onClick={() => { menu.current?.hidePopover(); command.run(); }}>
            {command.label}
            {command.hint && <span className="font-mono text-[0.74rem] opacity-75">{command.hint}</span>}
          </button>
        ))}
      </div>
    </>
  );
}
