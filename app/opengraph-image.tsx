import { ImageResponse } from "next/og";

export const alt = "Gabriel Barrero | Automatización para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80, background: "#100705", color: "#F9F4F0" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 260, background: "#FD7D27" }} />
        <div style={{ fontSize: 30, color: "#FD7D27", marginBottom: 24 }}>Gabriel Barrero · Red Soluciones TI</div>
        <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
          Automatizo lo repetitivo para que tú recuperes tu tiempo.
        </div>
      </div>
    ),
    size,
  );
}
