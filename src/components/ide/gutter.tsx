"use client";

import { useEffect, useRef, useState } from "react";

/** Line numbers, as many as the page is tall, and a highlight on the line under the mouse. */
export function Gutter() {
  const root = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const page = root.current?.parentElement;
    if (!page) return;
    const row = 28;
    const size = new ResizeObserver(() => setCount(Math.floor(page.offsetHeight / row)));
    size.observe(page);
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !band.current) return;
      const line = Math.floor((event.clientY - page.getBoundingClientRect().top) / row);
      band.current.style.transform = `translateY(${line * row}px)`;
      band.current.style.opacity = "1";
    };
    page.addEventListener("pointermove", follow, { passive: true });
    return () => {
      size.disconnect();
      page.removeEventListener("pointermove", follow);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
      <div ref={band} className="absolute inset-x-0 top-0 h-7 bg-raised opacity-0 transition-opacity" />
      <pre className="absolute top-0 left-0 w-11 text-right font-mono text-[0.72rem] leading-7 text-faint select-none">
        {Array.from({ length: count }, (_, i) => i + 1).join("\n")}
      </pre>
    </div>
  );
}
