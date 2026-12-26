"use client";

import { useEffect, useState } from "react";

function canRun3d(from: string) {
  if (!window.matchMedia(from).matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  // Refuses software rendering: without a graphics chip the drawn stack is the better experience.
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
}

/**
 * Text paints first. 3D is decided on once the browser has nothing better to do.
 * Pass a media query to skip the download on screens where the scene is hidden.
 */
export function use3d(from = "all") {
  const [mode, setMode] = useState<"waiting" | "3d" | "flat">("waiting");
  useEffect(() => {
    const start = () => setMode(canRun3d(from) ? "3d" : "flat");
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 300);
    return () => clearTimeout(id);
  }, [from]);
  return mode;
}
