import { NextResponse } from "next/server";

type ContactPayload = {
  problema?: unknown;
  cuando?: unknown;
  nombre?: unknown;
  empresa?: unknown;
  tel?: unknown;
  website?: unknown;
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: si un bot completa este campo oculto, no enviamos nada.
  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const nombre = text(body.nombre, 120);
  const empresa = text(body.empresa, 160);
  const tel = text(body.tel, 40);
  const problema = text(body.problema, 240);
  const cuando = text(body.cuando, 120);

  if (!nombre || !tel || !problema || !cuando) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  if (tel.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ error: "invalid_phone" }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error("Faltan TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID.");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const message = [
    "Nuevo contacto desde redsolucionesti.com",
    "",
    `Nombre: ${nombre}`,
    `Empresa: ${empresa || "No indicó"}`,
    `WhatsApp: ${tel}`,
    `Quiere mejorar: ${problema}`,
    `Cuándo empezar: ${cuando}`,
    "",
    `Recibido: ${new Date().toLocaleString("es-PE", { timeZone: "America/Lima" })}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        disable_web_page_preview: true,
      }),
      cache: "no-store",
    });

    const result = (await response.json()) as { ok?: boolean; description?: string };

    if (!response.ok || result.ok !== true) {
      console.error("Telegram rechazó el mensaje:", result.description ?? response.status);
      return NextResponse.json({ error: "telegram_error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("No se pudo conectar con Telegram:", error);
    return NextResponse.json({ error: "telegram_unreachable" }, { status: 502 });
  }
}
