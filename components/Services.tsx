import { Icon } from "./Icon";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section className="block wrap" id="servicios">
      <div className="sh">
        <p className="kicker or">Lo que hago</p>
        <h2>Cuatro formas de <span className="hl">devolverte tiempo</span></h2>
      </div>
      <div className="cards">
        {services.map((s) => (
          <div className="card" key={s.title}>
            <span className="bub"><Icon name={s.icon} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
