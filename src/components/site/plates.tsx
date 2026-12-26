"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** A picture standing on two coloured plates. Leans towards the mouse, never on touch. */
export function Plates({ children, className = "", hover = false }: { children: ReactNode; className?: string; hover?: boolean }) {
  const body = useRef<HTMLDivElement>(null);

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    const el = body.current;
    if (!el || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--ry", `${(x * 13).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(y * -10).toFixed(2)}deg`);
  };
  const rest = () => {
    body.current?.style.removeProperty("--ry");
    body.current?.style.removeProperty("--rx");
  };

  return (
    <div className={`plates ${hover ? "plates-hover" : ""} ${className}`} onPointerMove={lean} onPointerLeave={rest}>
      <div ref={body} className="plates-body">
        <div className="plate plate-back" aria-hidden="true" />
        <div className="plate plate-mid" aria-hidden="true" />
        <div className="plate plate-front">{children}</div>
      </div>
    </div>
  );
}
