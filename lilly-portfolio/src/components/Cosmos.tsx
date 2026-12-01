import { ArrowUpRight } from "lucide-react";
import { fmt, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import MoonToday from "./MoonToday";
import SectionHeading from "./SectionHeading";

/**
 * Astronomia de verdade: a foto astronômica do dia da NASA (APOD) e a fase da Lua de hoje.
 *
 * A foto vem da API pública da NASA e é renovada a cada 6 horas. Sem chave, usa a chave de
 * demonstração (DEMO_KEY), que tem limite baixo de uso; crie a sua, gratuita, em
 * https://api.nasa.gov e coloque em NASA_API_KEY. Se a NASA não responder, a foto
 * simplesmente não aparece e a seção mostra só a Lua.
 */

type Apod = { title: string; image: string; date: string; credit: string; text: string; link: string };

async function getApod(): Promise<Apod | null> {
  try {
    const key = process.env.NASA_API_KEY || "DEMO_KEY";
    const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${key}&thumbs=true`, {
      next: { revalidate: 21600 },
    });
    if (!response.ok) return null;

    const data = await response.json();
    // Em dias de vídeo, a API manda uma miniatura no lugar da imagem.
    const image: unknown = data.media_type === "image" ? data.url : data.thumbnail_url;
    if (typeof image !== "string" || typeof data.title !== "string") return null;

    const date = typeof data.date === "string" ? data.date : "";
    return {
      title: data.title,
      image,
      date,
      credit: typeof data.copyright === "string" ? data.copyright.replace(/\s+/g, " ").trim() : "NASA",
      text: typeof data.explanation === "string" ? data.explanation : "",
      link: date ? `https://apod.nasa.gov/apod/ap${date.slice(2).replace(/-/g, "")}.html` : "https://apod.nasa.gov/apod/",
    };
  } catch {
    return null;
  }
}

/** 2026-12-01 -> 01/12/2026 (pt) ou 12/01/2026 (en) */
function formatDate(date: string, locale: Locale) {
  const [year, month, day] = date.split("-");
  if (!year || !month || !day) return "";
  return locale === "pt" ? `${day}/${month}/${year}` : `${month}/${day}/${year}`;
}

export default async function Cosmos({ locale, t }: { locale: Locale; t: Dictionary }) {
  const apod = await getApod();
  const date = apod ? formatDate(apod.date, locale) : "";

  return (
    <section id="cosmos" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="✦" label={t.cosmos.kicker} title={t.cosmos.title} />

        <div className={apod ? "grid gap-6 lg:grid-cols-5" : "mx-auto max-w-md"}>
          {apod && (
            <article className="glass group relative overflow-hidden rounded-3xl lg:col-span-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={apod.image}
                alt={apod.title}
                loading="lazy"
                className="aspect-video w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="p-6 sm:p-8">
                <p className="hud-label text-accent">
                  {t.cosmos.apod}
                  {date ? ` · ${date}` : ""}
                </p>
                <h3 lang="en" className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-fg">
                  {apod.title}
                </h3>
                {apod.text && (
                  <p lang="en" className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-muted">
                    {apod.text}
                  </p>
                )}
                {locale === "pt" && <p className="mt-2 text-xs text-subtle">{t.cosmos.originalLanguage}</p>}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-subtle">{fmt(t.cosmos.credit, { credit: apod.credit })}</p>
                  <a
                    href={apod.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {t.cosmos.viewNasa}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          )}

          <div className={apod ? "lg:col-span-2" : ""}>
            <MoonToday />
          </div>
        </div>
      </div>
    </section>
  );
}
