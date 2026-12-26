"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { use3d } from "./use-3d";

const StackScene = dynamic(() => import("./stack-scene"), { ssr: false });

const ease = (f: number) => {
  // Hold each plate for a moment before moving to the next.
  const k = Math.min(1, Math.max(0, (f - 0.12) / 0.7));
  return k * k * (3 - 2 * k);
};

/**
 * Pins the 3D stack behind its panels. Panels are ordinary server-rendered
 * HTML, so the page reads and ranks the same with the 3D switched off.
 */
export function StackJourney({ poster, children }: { poster: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const stage = useRef(1);
  const mode = use3d();
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const element = root.current;
    const frame = pinned.current;
    if (!element || !frame) return;
    const panels = [...element.querySelectorAll<HTMLElement>("[data-panel]")];
    const place = element.querySelector<HTMLElement>("[data-stage]");

    const measure = () => {
      const top = parseFloat(getComputedStyle(frame).top) || 0;
      // Middle of the space left for the stack on phones, as a share of the canvas height.
      if (place) {
        const box = place.getBoundingClientRect();
        stage.current = (box.top + box.height / 2 - top) / frame.offsetHeight;
      }
      const y = top - element.getBoundingClientRect().top;
      let i = 0;
      while (i < panels.length - 1 && panels[i + 1].offsetTop <= y) i++;
      const from = panels[i].offsetTop;
      const to = panels[i + 1]?.offsetTop;
      progress.current = to === undefined ? i : i + ease((y - from) / (to - from));
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);

    const seen = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    seen.observe(element);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={root} data-mode={ready ? "ready" : mode} className="group/journey relative">
      <div className="pointer-events-none absolute inset-0">
        <div ref={pinned} className="sticky top-[var(--top)] h-[var(--pane)] overflow-hidden">
          <div className="iso-float absolute right-[3%] bottom-[8%] hidden h-[82%] w-[46%] transition-opacity duration-500 group-data-[mode=ready]/journey:opacity-0 @4xl:block">
            {poster}
          </div>
          {mode === "3d" && (
            <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}>
              <StackScene progress={progress} stage={stage} active={active} onReady={onReady} />
            </div>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
