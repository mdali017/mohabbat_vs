"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const WIDTH = 76;

/** A real minimap: draws what is on the page, shows where you are, and scrolls when clicked. */
export function Minimap() {
  const pathname = usePathname();
  const canvas = useRef<HTMLCanvasElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const scale = useRef(0.07);

  useEffect(() => {
    const map = canvas.current;
    const page = document.getElementById("page");
    if (!map || !page) return;

    const draw = () => {
      if (!map.offsetParent) return;
      const box = page.getBoundingClientRect();
      scale.current = Math.min(WIDTH / box.width, (window.innerHeight - 150) / box.height);
      const k = scale.current;
      const height = Math.ceil(box.height * k);
      const ratio = window.devicePixelRatio || 1;
      map.width = WIDTH * ratio;
      map.height = height * ratio;
      map.style.height = `${height}px`;
      const pen = map.getContext("2d");
      if (!pen) return;
      pen.scale(ratio, ratio);
      const css = getComputedStyle(document.documentElement);
      const ink = (name: string) => css.getPropertyValue(name).trim();

      for (const el of page.querySelectorAll<HTMLElement>("h1,h2,h3,p,li,dt,dd,label,input,textarea,.btn,img,[role=img]")) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || el.closest("[aria-hidden=true]")) continue;
        const x = (r.left - box.left) * k;
        const y = (r.top - box.top) * k;
        const picture = el.matches("img,[role=img],input,textarea");
        pen.globalAlpha = picture ? 0.35 : 0.8;
        pen.fillStyle = ink(picture ? "--violet" : el.matches(".btn,a") ? "--accent" : el.matches("h1,h2,h3") ? "--strong" : "--faint");
        if (picture || el.matches(".btn")) {
          pen.fillRect(x, y, r.width * k, r.height * k);
          continue;
        }
        const rows = Math.max(1, Math.round(r.height / (parseFloat(getComputedStyle(el).lineHeight) || 26)));
        for (let i = 0; i < rows; i++) {
          const width = Math.min(r.width, (el.textContent?.length ?? 10) * 8) * (i === rows - 1 && rows > 1 ? 0.6 : 1);
          pen.fillRect(x, y + (i * r.height * k) / rows + 0.4, width * k, Math.max(1, ((r.height * k) / rows) * 0.5));
        }
      }
    };
    const track = () => {
      if (!lens.current) return;
      const seen = window.innerHeight - 132;
      lens.current.style.height = `${seen * scale.current}px`;
      lens.current.style.transform = `translateY(${window.scrollY * scale.current}px)`;
    };
    const refresh = () => { draw(); track(); };

    const size = new ResizeObserver(refresh);
    size.observe(page);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("scroll", track, { passive: true });
    return () => {
      size.disconnect();
      theme.disconnect();
      window.removeEventListener("scroll", track);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      onClick={(event) => {
        const y = event.clientY - event.currentTarget.getBoundingClientRect().top;
        window.scrollTo({ top: y / scale.current - window.innerHeight / 2 });
      }}
      className="group fixed top-[var(--top)] right-0 bottom-[var(--bottom)] z-30 hidden w-[var(--map)] cursor-pointer border-l border-line bg-editor pt-0 pl-2 xl:block"
    >
      <canvas ref={canvas} style={{ width: WIDTH }} />
      <div ref={lens} className="absolute inset-x-0 top-0 bg-text/10 transition-colors group-hover:bg-text/15" />
    </div>
  );
}
