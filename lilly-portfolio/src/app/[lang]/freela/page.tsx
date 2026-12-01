import { Bot, Gamepad2, LayoutTemplate, MessageCircle, Rocket, ShoppingBag, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import QuoteButton from "@/components/QuoteButton";
import SectionHeading from "@/components/SectionHeading";
import { arts } from "@/data/freela";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "pt";
  const t = getDictionary(locale).freela;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `/${locale}/freela`,
      languages: { "pt-BR": "/pt/freela", en: "/en/freela" },
    },
  };
}

/** Um ícone para cada serviço, na mesma ordem de freela.services no dicionário. */
const serviceIcons: LucideIcon[] = [Rocket, LayoutTemplate, ShoppingBag, Bot, MessageCircle, Gamepad2];

export default async function FreelaPage({ params }: Props) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "pt";
  const t = getDictionary(locale).freela;

  return (
    <div data-scene="freela" className="relative">
      <div aria-hidden="true" className="scene-aurora" />

      {/* ===== Topo ===== */}
      <section className="relative px-4 pb-16 pt-36 sm:pt-44">
        <div className="mx-auto max-w-6xl">
          <p className="hud-label inline-flex items-center gap-3 text-accent">
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
            {t.kicker}
          </p>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.8rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            <span className="bg-gradient-to-br from-fg via-fg to-accent bg-clip-text text-transparent">{t.title}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t.text}</p>
          <div className="mt-9">
            <QuoteButton label={t.cta} />
          </div>
        </div>
      </section>

      {/* ===== Serviços ===== */}
      <section className="relative px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="01" label={t.servicesKicker} title={t.servicesTitle} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Rocket;
              return (
                <li key={service.title} className="glass group rounded-3xl p-6 transition duration-300 hover:border-accent/40 sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition duration-300 group-hover:shadow-[0_0_28px_rgb(var(--accent)/0.35)]">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <h2 className="mt-5 text-xl font-semibold tracking-tight text-fg">{service.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{service.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ===== Como funciona ===== */}
      <section className="relative px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="02" label={t.processKicker} title={t.processTitle} />
          <ol className="grid gap-4 md:grid-cols-5">
            {t.process.map((step, index) => (
              <li key={step.title} className="glass relative rounded-2xl p-5">
                <span className="text-sm font-semibold tabular-nums text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-semibold tracking-tight text-fg">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-subtle">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Galeria (só aparece quando houver artes em src/data/freela.ts) ===== */}
      {arts.length > 0 && (
        <section className="relative px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading index="03" label="e-sports" title={t.galleryTitle} />
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {arts.map((art) => (
                <li
                  key={art.image}
                  className="group overflow-hidden rounded-2xl border border-line/10 bg-line/[0.03] transition duration-500 hover:-translate-y-1 hover:border-accent/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={`${art.kind}: ${art.title}`}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <p className="truncate text-sm font-medium text-fg">{art.title}</p>
                    <span className="hud-label shrink-0 text-accent">{art.kind}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ===== Chamada final ===== */}
      <section className="relative px-4 pb-28 pt-8 sm:pb-36">
        <div className="glass mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[2rem] p-8 sm:flex-row sm:items-center sm:p-12">
          <p className="max-w-xl text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{t.closing}</p>
          <QuoteButton label={t.cta} />
        </div>
      </section>
    </div>
  );
}
