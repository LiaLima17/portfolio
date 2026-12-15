import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Capa que aparece quando o link do site é compartilhado (WhatsApp, Instagram, Discord...).
 * É gerada automaticamente no build, a partir dos dados de src/lib/site.ts.
 */
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "#0E0B1D",
          color: "#C9C2E3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 7, color: "#8B7CC7" }}>PORTFÓLIO 2026</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 190, fontWeight: 500, letterSpacing: -6, fontFamily: "Georgia, serif" }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#C9C2E3" }}>{site.role}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 28, color: "#8B7CC7" }}>{site.pitch}</div>
        </div>

        <div
          style={{
            display: "flex",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "#2A1E4D",
            border: "3px solid #8B7CC7",
            boxShadow: "18px 18px 0 #5A3B8C",
          }}
        />
      </div>
    ),
    size,
  );
}
