"use client";

import Image from "next/image";
import { useRef } from "react";
import { Icon } from "./Icon";
import type { ClientCase } from "@/lib/content";

/** Carrusel de resultados de clientes. No se muestra mientras no haya casos reales. */
export default function Cases({ items }: { items: ClientCase[] }) {
  const track = useRef<HTMLDivElement>(null);
  if (items.length === 0) return null;

  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="block wrap" id="casos">
      <div className="in">
        <div className="sh">
          <p className="kicker or">Casos reales</p>
          <h2>Resultados de <span className="hl">clientes</span></h2>
        </div>
        <div className="chead">
          <div className="cnav">
            <button type="button" aria-label="Anterior" onClick={() => scroll(-1)}><Icon name="left" /></button>
            <button type="button" aria-label="Siguiente" onClick={() => scroll(1)}><Icon name="arrow" /></button>
          </div>
        </div>
        <div className="ctrack" ref={track}>
          {items.map((c) => (
            <figure className="case" key={c.nombre}>
              {c.img && <Image src={c.img} alt={c.nombre} fill sizes="260px" />}
              <figcaption><b>{c.resultado}</b><span>{c.nombre}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
