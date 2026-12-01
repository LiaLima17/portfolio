import { ImageResponse } from "next/og";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/lib/site";

/**
 * Capa que aparece quando o link do site é compartilhado (LinkedIn, WhatsApp, Discord...).
 * É gerada no build, uma para cada idioma.
 */
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "pt");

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
          background: "linear-gradient(125deg, #020208 0%, #0b1030 55%, #0c1a3d 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 7, color: "#7dd3fc" }}>
            {t.hero.kicker.replace("// ", "").toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 170, fontWeight: 700, letterSpacing: -8 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 40, color: "#e2e8f0" }}>{t.role}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 26, color: "#a5b4fc" }}>{t.pitch}</div>
        </div>

        {/* Galáxia: disco azul inclinado com núcleo quente */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 320, height: 320 }}>
          <div
            style={{
              display: "flex",
              position: "absolute",
              width: 320,
              height: 130,
              borderRadius: 320,
              transform: "rotate(-22deg)",
              backgroundImage:
                "radial-gradient(ellipse at center, rgba(253,224,180,0.9) 0%, rgba(125,211,252,0.55) 25%, rgba(59,130,246,0.25) 55%, rgba(2,2,8,0) 72%)",
            }}
          />
          <div
            style={{
              display: "flex",
              width: 46,
              height: 46,
              borderRadius: 46,
              background: "#fffaf0",
              boxShadow: "0 0 40px 18px rgba(253, 224, 180, 0.6), 0 0 140px 60px rgba(56, 189, 248, 0.35)",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
