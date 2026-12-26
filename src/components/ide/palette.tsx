"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Search } from "lucide-react";

export type Command = { id: string; label: string; hint?: string; run: () => void };

/** Ctrl+K: type a few letters, press Enter, and you are there. */
export function Palette({ commands, onClose }: { commands: Command[]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => dialog.current?.showModal(), []);
  useEffect(() => {
    list.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
  }, [index, query]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = commands.filter(({ label, hint }) => {
    const text = `${label} ${hint ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  const pick = (command?: Command) => {
    if (!command) return;
    dialog.current?.close();
    command.run();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && found.length) {
      event.preventDefault();
      setIndex((index + step + found.length) % found.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(found[index]);
    }
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current?.close()}
      aria-label="Go to a page or run a command"
      className="mx-auto mt-[12svh] w-[min(38rem,calc(100%-2rem))] rounded-xl border border-line bg-panel p-0 text-text shadow-2xl backdrop:bg-black/55"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search size={17} className="text-muted" aria-hidden="true" />
        <input
          autoFocus
          value={query}
          onChange={(event) => { setQuery(event.target.value); setIndex(0); }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={found[index] ? `palette-${found[index].id}` : undefined}
          aria-label="Page or command"
          placeholder="Page or command"
          className="h-13 w-full bg-transparent text-strong outline-none placeholder:text-muted"
        />
      </div>
      <ul ref={list} id="palette-list" role="listbox" aria-label="Results" className="max-h-[50svh] overflow-y-auto p-1.5">
        {found.map((command, i) => (
          <li
            key={command.id}
            id={`palette-${command.id}`}
            role="option"
            aria-selected={i === index}
            onPointerMove={() => setIndex(i)}
            onClick={() => pick(command)}
            className="menu-item min-h-11 cursor-pointer"
          >
            <span className="truncate">{command.label}</span>
            {command.hint && <span className="shrink-0 font-mono text-[0.78rem] opacity-80">{command.hint}</span>}
          </li>
        ))}
      </ul>
      {found.length === 0 && <p className="px-5 pb-5 text-muted">Nothing matches “{query}”. Try “projects” or “contact”.</p>}
    </dialog>
  );
}
