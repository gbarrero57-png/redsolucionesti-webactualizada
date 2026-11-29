"use client";

import { useEffect } from "react";

/** Llena la línea de tiempo de la historia a medida que se hace scroll. */
export default function TimelineProgress() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".stages");
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight * 0.55 - r.top) / r.height, 0), 1);
      el.style.setProperty("--tp", String(p));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
