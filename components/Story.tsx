import { Icon } from "./Icon";
import PhotoFrame from "./PhotoFrame";
import { stages } from "@/lib/content";
import { waLink } from "@/lib/site";

export default function Story() {
  const wa = waLink();
  return (
    <section className="block wrap" id="historia">
      <div className="sh">
        <p className="kicker or">Mi historia real</p>
        <h2>Del pueblo al mundo de la <span className="hl">tecnología</span></h2>
        <p className="sub">Un camino que no fue recto, pero me enseñó a hacer que las cosas funcionen.</p>
      </div>

      <div className="stages">
        {stages.map((s) => (
          <article className="stage" key={s.title}>
            <div className={`pics${s.photos.length > 1 ? " two" : ""}`}>
              {s.photos.map((src, j) => (
                <PhotoFrame key={j} src={src} alt={`${s.label}: ${s.places[j] ?? s.title}`} place={s.places[j] ?? s.label} contain={s.contain} />
              ))}
            </div>
            <span className="lab">{s.label}</span>
            <h3>{s.title}</h3>
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p className="tag">{s.tag}</p>
          </article>
        ))}
      </div>

      <div className="endcard">
        <h3>No se trata de automatizar por automatizar. <span className="hl">Se trata de devolverle tiempo a las personas.</span></h3>
        <a className="cta" href={wa ?? "#formulario"} {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <Icon name="msg" />Escríbeme por WhatsApp
        </a>
      </div>
    </section>
  );
}
