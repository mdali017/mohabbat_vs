"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import type { SiteFile } from "@/lib/files";
import type { Profile } from "@/lib/types";

type Line = { kind: "in" | "out" | "bad"; text: string };
type Props = {
  files: SiteFile[];
  profile: Profile;
  go: (href: string) => void;
  setTheme: (theme: "night" | "day") => void;
  onClose: () => void;
};

const HELP = `help              this list
ls                every page on this site
open <page>       go to a page, for example: open about
whoami            who built this
contact           email and links
theme night|day   change the colours
date              the time in Dhaka
clear             empty the terminal
exit              close it`;

/** A small shell over the site. Every command does what it says. */
export function Terminal({ files, profile, go, setTheme, onClose }: Props) {
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: "Type help and press Enter." }]);
  const [history, setHistory] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => input.current?.focus(), []);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [lines]);

  const path = (file: SiteFile) => (file.folder ? `${file.folder}/${file.name}` : file.name);

  const run = (raw: string): Line | null => {
    const [command = "", ...rest] = raw.trim().split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    const out = (text: string): Line => ({ kind: "out", text });
    const bad = (text: string): Line => ({ kind: "bad", text });

    switch (command.toLowerCase()) {
      case "help": return out(HELP);
      case "ls": return out(files.map((file) => `${path(file).padEnd(38)}${file.label}`).join("\n"));
      case "whoami": return out(`${profile.name}\n${profile.role}, ${profile.location}\n${profile.headline}`);
      case "contact": return out(`${profile.email}\n${profile.linkedin_url}\n${profile.github_url}\n\nor: open contact`);
      case "date": return out(new Date().toLocaleString("en-GB", { timeZone: "Asia/Dhaka", dateStyle: "full", timeStyle: "short" }));
      case "clear": setLines([]); return null;
      case "exit": onClose(); return null;
      case "theme":
        if (arg !== "night" && arg !== "day") return bad("theme night, or theme day");
        setTheme(arg);
        return out(`Theme: ${arg}`);
      case "open": case "cd": case "cat": {
        const target = files.find((file) => [file.name, path(file), file.label, file.name.replace(/\.\w+$/, "")].some((name) => name.toLowerCase() === arg))
          ?? (arg === "projects" ? files.find((file) => file.href === "/projects") : undefined);
        if (!target) return bad(arg ? `No page called ${arg}. Try ls.` : "Which page? Try: open about");
        go(target.href);
        return out(`Opened ${path(target)}`);
      }
      case "sudo":
        if (/hire/.test(arg)) { go("/contact"); return out("Permission granted. Opening contact.sh"); }
        return bad("Nice try.");
      case "": return null;
      default: return bad(`${command}: not a command here. Try help.`);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const field = input.current;
    if (!field) return;
    const raw = field.value;
    field.value = "";
    if (raw.trim()) {
      setHistory([...history, raw]);
      setAt(history.length + 1);
    }
    if (raw.trim().toLowerCase() === "clear") { setLines([]); return; }
    const result = run(raw);
    setLines((old) => [...old, { kind: "in", text: raw }, ...(result ? [result] : [])]);
  };

  const recall = (event: KeyboardEvent<HTMLInputElement>) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (event.key === "Escape") onClose();
    if (!step) return;
    event.preventDefault();
    const next = Math.min(history.length, Math.max(0, at + step));
    setAt(next);
    event.currentTarget.value = history[next] ?? "";
  };

  return (
    <section
      aria-label="Terminal"
      className="fixed right-0 bottom-[var(--bottom)] left-[var(--side)] z-40 flex h-72 flex-col border-t border-line bg-panel font-mono text-[0.82rem]"
    >
      <div className="flex items-center justify-between border-b border-line pl-4">
        <h2 className="py-1.5 text-[0.82rem] text-text">Terminal</h2>
        <button type="button" onClick={onClose} aria-label="Close terminal" className="grid h-9 w-11 place-items-center hover:bg-raised-2"><X size={16} aria-hidden="true" /></button>
      </div>
      <div ref={log} onClick={() => input.current?.focus()} className="grow overflow-y-auto px-4 py-3">
        <div role="log" aria-live="polite">
          {lines.map((line, i) => (
            <p key={i} className={`whitespace-pre-wrap break-words ${line.kind === "bad" ? "text-red" : line.kind === "in" ? "text-strong" : "text-muted"}`}>
              {line.kind === "in" && <span className="text-green">dhaka $ </span>}
              {line.text}
            </p>
          ))}
        </div>
        <form onSubmit={submit} className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="text-green">dhaka $</label>
          <input
            ref={input}
            id="terminal-input"
            onKeyDown={recall}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="h-8 grow bg-transparent text-strong caret-accent outline-none"
          />
        </form>
      </div>
    </section>
  );
}
