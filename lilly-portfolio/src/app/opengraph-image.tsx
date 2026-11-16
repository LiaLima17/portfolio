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
          background: "linear-gradient(125deg, #020208 0%, #0b1030 55%, #1e1250 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 7, color: "#7dd3fc" }}>PORTFÓLIO 2026</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 190, fontWeight: 700, letterSpacing: -8 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#e2e8f0" }}>{site.role}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 28, color: "#a5b4fc" }}>{site.pitch}</div>
        </div>

        {/* Buraco negro */}
        <div
          style={{
            display: "flex",
            width: 250,
            height: 250,
            borderRadius: 250,
            background: "#000000",
            border: "3px solid #ffedd5",
            boxShadow: "0 0 50px 12px rgba(253, 186, 116, 0.55), 0 0 150px 60px rgba(99, 102, 241, 0.5)",
          }}
        />
      </div>
    ),
    size,
  );
}
