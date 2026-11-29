"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; z: number; r: number; v: number; ph: number; sp: number; c: string };
const COLORS = ["#ff8a3d", "#fd7d27", "#ffb066", "#ff6a1a", "#ff8a3d", "#F9F4F0"];

/** Brasas naranjas que flotan despacio sobre el fondo oscuro. Reaccionan al scroll y al puntero. */
export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rnd = Math.random;
    let w = 0, h = 0, raf = 0, lastY = window.scrollY;
    let ps: P[] = [];
    const m = { x: -999, y: -999 };

    const init = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.round((w * h) / 7000));
      ps = Array.from({ length: n }, () => {
        const z = rnd();
        return { x: rnd() * w, y: rnd() * h, z, r: 0.6 + z * 1.7, v: 0.08 + z * 0.3, ph: rnd() * 6.28, sp: 0.6 + rnd() * 1.4, c: COLORS[(rnd() * COLORS.length) | 0] };
      });
    };

    const draw = (t: number) => {
      const move = !reduce.matches;
      ctx.clearRect(0, 0, w, h);
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      for (const p of ps) {
        if (move) {
          p.y -= p.v + dy * p.z * 0.4;
          p.x += Math.sin(t / 1800 + p.ph) * 0.18;
          if (p.y < -6) { p.y = h + 6; p.x = rnd() * w; }
          if (p.y > h + 6) p.y = -6;
          const ex = p.x - m.x, ey = p.y - m.y, q = Math.hypot(ex, ey);
          if (q < 90 && q > 0) { p.x += (ex / q) * 1.2; p.y += (ey / q) * 1.2; }
        }
        const a = (0.25 + 0.55 * p.z) * (move ? 0.6 + 0.4 * Math.sin((t / 1000) * p.sp + p.ph) : 1);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = a * 0.16;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, 6.283); ctx.fill();
        ctx.globalAlpha = a;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (move) raf = requestAnimationFrame(draw);
    };

    const loop = () => { raf = requestAnimationFrame(draw); };
    const onMove = (e: PointerEvent) => { m.x = e.clientX; m.y = e.clientY; };
    const onOut = () => { m.x = m.y = -999; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) loop(); };
    const onResize = () => { if (window.innerWidth !== w) { init(); if (reduce.matches) draw(0); } };

    init();
    if (reduce.matches) draw(0);
    else {
      loop();
      addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onOut);
      document.addEventListener("visibilitychange", onVis);
    }
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onOut);
      document.removeEventListener("visibilitychange", onVis);
      removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} id="embers" aria-hidden="true" />;
}
