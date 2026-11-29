"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { waLink } from "@/lib/site";

type Key = "problema" | "cuando" | "nombre" | "empresa" | "tel";
type Step =
  | { kind: "choice"; key: Key; question: string; options: string[] }
  | { kind: "input"; key: Key; question: string; placeholder: string; type: string; auto: string; required: boolean };

const steps: Step[] = [
  { kind: "choice", key: "problema", question: "¿Qué te gustaría mejorar primero?", options: ["Tareas repetitivas y manuales", "La atención a mis clientes", "Información dispersa en varias plataformas", "Todavía no lo tengo claro"] },
  { kind: "choice", key: "cuando", question: "¿Cuándo te gustaría empezar?", options: ["Lo antes posible", "En las próximas semanas", "Estoy explorando opciones"] },
  { kind: "input", key: "nombre", question: "¿Cuál es tu nombre?", placeholder: "Tu nombre y apellidos", type: "text", auto: "name", required: true },
  { kind: "input", key: "empresa", question: "¿Cómo se llama tu empresa u organización?", placeholder: "Opcional", type: "text", auto: "organization", required: false },
  { kind: "input", key: "tel", question: "¿Cuál es tu WhatsApp?", placeholder: "+51 900 000 000", type: "tel", auto: "tel", required: true },
];
type Answers = Partial<Record<Key, string>>;

/** Formulario por pasos. No usa servidor: al terminar prepara el mensaje para enviarlo por WhatsApp. */
export default function ContactForm() {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  const [a, setA] = useState<Answers>({});
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    heading.current?.focus({ preventScroll: true });
  }, [i, done]);

  const go = (n: number) => { setError(""); setI(n); };

  const submit = (form: FormData, step: Extract<Step, { kind: "input" }>) => {
    const v = String(form.get(step.key) ?? "").trim();
    if (step.required && !v) { setError("Completa este dato para continuar."); return; }
    if (step.key === "tel" && v.replace(/\D/g, "").length < 7) { setError("Escribe un número válido, con código de país."); return; }
    setA({ ...a, [step.key]: v });
    if (i === steps.length - 1) setDone(true); else go(i + 1);
  };

  if (done) {
    const text = `Hola Gabriel, soy ${a.nombre}${a.empresa ? " de " + a.empresa : ""}. Quiero mejorar: ${a.problema}. Me gustaría empezar: ${(a.cuando ?? "").toLowerCase()}. Mi WhatsApp: ${a.tel}.`;
    const link = waLink(text);
    return (
      <div className="app" aria-live="polite">
        <div className="step center">
          <div className="ck"><Icon name="ok" /></div>
          <h3 className="q" tabIndex={-1} ref={heading}>Gracias, {a.nombre}.</h3>
          <p className="sub">Toca el botón para abrir WhatsApp con tus respuestas ya escritas y enviármelas.</p>
          {link ? (
            <a className="cta" href={link} target="_blank" rel="noopener noreferrer"><Icon name="msg" />Abrir WhatsApp</a>
          ) : (
            <p className="err">Falta configurar el número de WhatsApp (NEXT_PUBLIC_WHATSAPP).</p>
          )}
        </div>
      </div>
    );
  }

  const step = steps[i];
  return (
    <div className="app" aria-live="polite">
      <div className="step" key={i}>
        <div className="bar" aria-label={`Paso ${i + 1} de ${steps.length}`}>
          {steps.map((_, j) => <i key={j} className={j <= i ? "on" : undefined} />)}
        </div>
        <h3 className="q" tabIndex={-1} ref={heading}>{step.question}</h3>
        {step.kind === "choice" ? (
          step.options.map((o) => (
            <button key={o} type="button" className="opt" onClick={() => { setA({ ...a, [step.key]: o }); go(i + 1); }}>{o}</button>
          ))
        ) : (
          <form noValidate onSubmit={(e) => { e.preventDefault(); submit(new FormData(e.currentTarget), step); }}>
            <input name={step.key} type={step.type} autoComplete={step.auto} placeholder={step.placeholder} aria-label={step.question}
              inputMode={step.type === "tel" ? "tel" : undefined} defaultValue={a[step.key] ?? ""} />
            <p className="err" role="alert">{error}</p>
            <button type="submit" className="cta">{i === steps.length - 1 ? "Enviar por WhatsApp" : "Continuar"}</button>
          </form>
        )}
        {i > 0 && <button type="button" className="back" onClick={() => go(i - 1)}>← Atrás</button>}
      </div>
    </div>
  );
}
