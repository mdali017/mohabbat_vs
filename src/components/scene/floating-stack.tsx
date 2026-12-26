"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { use3d } from "./use-3d";

const StackScene = dynamic(() => import("./stack-scene"), { ssr: false });

/** The three plates on their own, hovering in the hero photo. */
export function FloatingStack({ poster }: { poster: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const stage = useRef(0.5);
  const mode = use3d("(min-width: 64rem)");
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!root.current) return;
    const seen = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    seen.observe(root.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={root} className="relative h-full w-full">
      <div className={`iso-float h-full w-full transition-opacity duration-500 ${ready ? "opacity-0" : ""}`}>{poster}</div>
      {mode === "3d" && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}>
          <StackScene floating progress={progress} stage={stage} active={active} onReady={onReady} />
        </div>
      )}
    </div>
  );
}
