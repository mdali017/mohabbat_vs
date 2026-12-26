import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FileIcon } from "@/components/ide/file-icon";

/** Closes every page with the next one to read. */
export function NextFile({ href, name, text }: { href: string; name: string; text: string }) {
  return (
    <Link href={href} className="group relative block border-t border-line bg-panel transition-colors hover:bg-raised">
      <span className="page flex items-center justify-between gap-6 py-9 lg:py-12">
        <span>
          <span className="flex items-center gap-2 font-mono text-[0.82rem] text-muted"><FileIcon name={name} /> {name}</span>
          <span className="display-sm mt-1.5 block text-2xl text-strong lg:text-3xl">{text}</span>
        </span>
        <ArrowRight size={30} className="shrink-0 text-accent transition-transform group-hover:translate-x-2" aria-hidden="true" />
      </span>
    </Link>
  );
}
