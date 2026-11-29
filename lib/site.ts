export const site = {
  name: "Red Soluciones TI",
  founder: "Gabriel Barrero",
  url: "https://redsolucionesti.com",
  description:
    "Gabriel Barrero, fundador de Red Soluciones TI. Automatizo procesos para que las empresas recuperen su tiempo.",
  /** Solo dígitos con código de país. Se configura en .env.local (NEXT_PUBLIC_WHATSAPP). */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};

export const waMessage =
  "Hola Gabriel, quiero conversar sobre cómo automatizar procesos en mi negocio.";

/** Devuelve el enlace de WhatsApp, o null si todavía no hay número configurado. */
export function waLink(text: string = waMessage): string | null {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
    : null;
}
