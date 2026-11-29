"use client";

import { useEffect } from "react";

const SELECTOR = ".stage, .sh, .cards, .endcard";

/** Aparición suave al hacer scroll. Sin JavaScript o con "reducir movimiento", todo queda visible. */
export default function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(SELECTOR).forEach((el) => {
      el.classList.add("rv2");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
