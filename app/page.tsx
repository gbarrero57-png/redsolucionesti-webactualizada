import Embers from "@/components/Embers";
import ScrollBar from "@/components/ScrollBar";
import ScrollReveal from "@/components/ScrollReveal";
import TimelineProgress from "@/components/TimelineProgress";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Story from "@/components/Story";
import Cases from "@/components/Cases";
import ContactForm from "@/components/ContactForm";
import { cases } from "@/lib/content";

export default function Home() {
  return (
    <>
      <div className="cosmos" aria-hidden="true" />
      <Embers />
      <ScrollBar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Story />
        <Cases items={cases} />
        <section className="block wrap" id="formulario">
          <div className="sh">
            <h2>Cuéntame <span className="hl">cómo trabajas</span></h2>
            <p className="sub">Cinco preguntas rápidas y me pondré en contacto contigo para conversar sobre qué podemos mejorar.</p>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="foot">© {new Date().getFullYear()} — Red Soluciones TI. Todos los derechos reservados.</footer>
      <ScrollReveal />
      <TimelineProgress />
    </>
  );
}
