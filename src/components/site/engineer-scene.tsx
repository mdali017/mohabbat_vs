"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

const SIZES = "(min-width: 64rem) 46vw, 100vw";

/** The hero photo in three layers. They shift apart as the mouse moves, which gives real depth. */
export function EngineerScene({ alt, front }: { alt: string; front: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !root.current) return;
      root.current.style.setProperty("--px", ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      root.current.style.setProperty("--py", ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[#12131b]">
      <Image src="/workspace.webp" alt="" fill sizes={SIZES} loading="eager" className="scene-layer scene-room object-cover object-[8%_20%] lg:object-[68%_20%]" />
      <div className="scene-side absolute inset-0" />
      <Image src="/engineer.webp" alt={alt} fill sizes={SIZES} loading="eager" fetchPriority="high" className="scene-layer scene-person object-cover object-[50%_20%]" />
      <div className="scene-fade absolute inset-0" />
      <div className="scene-layer scene-front absolute right-[1%] bottom-[4%] hidden h-[41%] w-[43%] lg:block" aria-hidden="true">{front}</div>
    </div>
  );
}
