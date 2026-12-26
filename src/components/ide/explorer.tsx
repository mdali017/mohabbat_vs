"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { SiteFile } from "@/lib/files";
import { FileIcon } from "./file-icon";

export function Explorer({ files, onOpen }: { files: SiteFile[]; onOpen?: () => void }) {
  const pathname = usePathname();
  const [folderOpen, setFolderOpen] = useState(true);

  const row = (file: SiteFile) => {
    const active = pathname === file.href;
    return (
      <li key={file.href}>
        <Link
          href={file.href}
          onClick={onOpen}
          title={file.label}
          aria-current={active ? "page" : undefined}
          aria-label={`${file.name}, ${file.label}`}
          className={`flex min-h-11 items-center gap-2.5 border-l-2 pr-3 lg:min-h-8 ${file.folder ? "pl-9" : "pl-4"} ${
            active ? "border-accent bg-raised-2 text-strong" : "border-transparent hover:bg-raised"
          }`}
        >
          <FileIcon name={file.name} />
          <span className="truncate">{file.name}</span>
        </Link>
      </li>
    );
  };

  const first = files.findIndex((file) => file.folder);
  const inside = files.filter((file) => file.folder);
  const Chevron = folderOpen ? ChevronDown : ChevronRight;

  return (
    <nav aria-label="Pages" className="font-mono text-[0.82rem]">
      <ul>
        {files.slice(0, first).map(row)}
        <li>
          <button
            type="button"
            aria-expanded={folderOpen}
            onClick={() => setFolderOpen(!folderOpen)}
            className="flex min-h-11 w-full items-center gap-1.5 border-l-2 border-transparent pl-3 hover:bg-raised lg:min-h-8"
          >
            <Chevron size={15} className="text-muted" aria-hidden="true" /> projects
          </button>
          {folderOpen && <ul>{inside.map(row)}</ul>}
        </li>
        {files.slice(first + inside.length).map(row)}
      </ul>
    </nav>
  );
}
