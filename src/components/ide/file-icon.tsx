import { Atom, Braces, FileCode2, FileText, Layers, SquareTerminal, type LucideIcon } from "lucide-react";
import { extension } from "@/lib/files";

const ICONS: Record<string, [LucideIcon, string]> = {
  tsx: [Atom, "text-cyan"],
  ts: [Braces, "text-accent"],
  py: [FileCode2, "text-orange"],
  md: [FileText, "text-violet"],
  yaml: [Layers, "text-red"],
  sh: [SquareTerminal, "text-green"],
};

export function FileIcon({ name }: { name: string }) {
  const [Icon, color] = ICONS[extension(name)] ?? [FileText, "text-muted"];
  return <Icon size={15} strokeWidth={2} className={`shrink-0 ${color}`} aria-hidden="true" />;
}
