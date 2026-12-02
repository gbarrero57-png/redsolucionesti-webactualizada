"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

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
type Answers = Partial<Record<Key, string>> & { website?: string };
type Status = "sending" | "sent" | "error";

/** Formulario por pasos. Al terminar envía las respuestas al servidor y estas se reenvían a Telegram. */
export default function ContactForm() {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  const [a, setA] = useState<Answers>({});
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("sending");
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const busy = useRef(false);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    heading.current?.focus({ preventScroll: true });
  }, [i, done, status]);

  const go = (n: number) => { setError(""); setI(n); };

  const send = async (answers: Answers) => {
    if (busy.current) return;
    busy.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      if (!response.ok) throw new Error("send_failed");
      setStatus("sent");
    } catch {
      busy.current = false;
      setStatus("error");
    }
  };

  const submit = (form: FormData, step: Extract<Step, { kind: "input" }>) => {
    const v = String(form.get(step.key) ?? "").trim();
    if (step.required && !v) { setError("Completa este dato para continuar."); return; }
    if (step.key === "tel" && v.replace(/\D/g, "").length < 7) { setError("Escribe un número válido, con código de país."); return; }
    const answers = { ...a, [step.key]: v, website: String(form.get("website") ?? "") || a.website || "" };
    setA(answers);
    if (i === steps.length - 1) {
      setDone(true);
      void send(answers);
    } else {
      go(i + 1);
    }
  };

  if (done) {
    return (
      <div className="app" aria-live="polite">
        <div className="step center">
          {status === "error" ? (
            <>
              <div className="ck"><Icon name="msg" /></div>
              <h3 className="q" tabIndex={-1} ref={heading}>No pudimos enviar tus datos.</h3>
              <p className="sub">Revisa tu conexión y vuelve a intentarlo.</p>
              <button type="button" className="cta" onClick={() => void send(a)}>Reintentar</button>
            </>
          ) : (
            <>
              <div className="ck"><Icon name={status === "sent" ? "ok" : "msg"} /></div>
              <h3 className="q" tabIndex={-1} ref={heading}>
                {status === "sent" ? `Gracias, ${a.nombre}.` : "Enviando tus datos..."}
              </h3>
              <p className="sub">
                {status === "sent" ? "Recibí tus datos. Nos comunicaremos muy pronto." : "Un momento, por favor."}
              </p>
            </>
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
            <input className="hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className="err" role="alert">{error}</p>
            <button type="submit" className="cta">{i === steps.length - 1 ? "Enviar mis datos" : "Continuar"}</button>
          </form>
        )}
        {i > 0 && <button type="button" className="back" onClick={() => go(i - 1)}>← Atrás</button>}
      </div>
    </div>
  );
}
