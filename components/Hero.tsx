import Image from "next/image";
import { Icon } from "./Icon";
import { heroPhoto } from "@/lib/content";
import { waLink } from "@/lib/site";

export default function Hero() {
  // Sin número configurado, el botón de WhatsApp lleva al formulario.
  const wa = waLink();
  return (
    <header className="hero wrap" id="top">
      <p className="kicker">Gabriel Barrero · technology for business</p>
      <p className="pill"><span>Automatización e IA para empresas</span></p>
      <h1>
        Automatizo lo repetitivo para que tú <span className="hl">recuperes tu tiempo</span>.
      </h1>
      <p className="lead">
        Ayudo a las empresas a dejar de hacer a mano lo que un sistema puede hacer solo. Primero entiendo cómo
        trabajas; después construyo solo lo que de verdad tiene sentido.
      </p>
      <div className="hcard">
        {heroPhoto ? (
          <Image src={heroPhoto} alt="Gabriel Barrero, fundador de Red Soluciones TI" fill priority sizes="(max-width: 720px) 90vw, 400px" />
        ) : (
          <div className="ph" aria-hidden="true">
            <b>GB</b>
            <small><Icon name="cam" />Aquí va tu fotografía</small>
          </div>
        )}
      </div>
      <a className="cta" href="#formulario">Hablemos de tu negocio <Icon name="down" /></a>
      <a className="cta ghost" href={wa ?? "#formulario"} {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <Icon name="msg" />Escríbeme por WhatsApp
      </a>
      <p className="micro">Sin compromiso · Conversación por WhatsApp</p>
    </header>
  );
}
