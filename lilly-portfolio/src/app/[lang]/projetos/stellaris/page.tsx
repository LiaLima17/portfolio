import { ArrowLeft, ArrowUpRight, Download, Github, PlayCircle, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import SectionHeading from "@/components/SectionHeading";
import PhoneFrame from "@/components/stellaris/PhoneFrame";
import ScreenGallery from "@/components/stellaris/ScreenGallery";
import { stellaris } from "@/data/stellaris";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "pt";
  return {
    title: getDictionary(locale).stellaris.metaTitle,
    description: stellaris.intro[locale],
    alternates: {
      canonical: `/${locale}/projetos/stellaris`,
      languages: { "pt-BR": "/pt/projetos/stellaris", en: "/en/projetos/stellaris" },
    },
  };
}

// Verifica, no servidor, se o arquivo existe em /public
const hasPublicFile = (src: string) => existsSync(path.join(process.cwd(), "public", src));

// Botão de link; se a URL estiver vazia, não aparece
function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

export default async function StellarisPage({ params }: Props) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "pt";
  const t = getDictionary(locale).stellaris;

  const hasVideo = hasPublicFile(stellaris.video.src);
  const poster = hasPublicFile(stellaris.video.poster) ? stellaris.video.poster : undefined;
  const screens = stellaris.screens
    .filter((screen) => hasPublicFile(screen.src))
    .map((screen) => ({ src: screen.src, caption: screen.caption[locale] }));

  return (
    <div data-scene="stellaris" className="relative">
      <div aria-hidden="true" className="scene-aurora" />

      {/* ===== Topo + vídeo ===== */}
      <section className="relative px-4 pb-20 pt-32 sm:pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Link
              href={`/${locale}#projetos`}
              className="hud-label inline-flex items-center gap-2 transition hover:text-fg"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              {t.back}
            </Link>

            <p className="hud-label mt-10 flex flex-wrap items-center gap-3 text-accent">
              <span>{t.caseLabel}</span>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] tracking-[0.18em]">
                v{stellaris.version}
              </span>
            </p>

            <h1 className="mt-4 text-[clamp(3.5rem,11vw,7rem)] font-bold leading-[0.9] tracking-[-0.05em]">
              <span className="bg-gradient-to-br from-fg via-fg to-accent bg-clip-text text-transparent">Stellaris</span>
            </h1>
            <p className="mt-5 text-2xl font-medium tracking-tight text-fg">{stellaris.tagline[locale]}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{stellaris.intro[locale]}</p>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Stack">
              {stellaris.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line/10 bg-line/[0.04] px-3 py-1 text-xs font-medium text-muted">
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href={stellaris.github}>
                <Github aria-hidden="true" className="h-4 w-4" />
                {t.codeGithub}
              </ActionLink>
              <ActionLink href={stellaris.download}>
                <Download aria-hidden="true" className="h-4 w-4" />
                {t.download}
              </ActionLink>
            </div>
          </div>

          <div>
            <PhoneFrame>
              {hasVideo ? (
                <video
                  className="h-full w-full object-cover"
                  src={stellaris.video.src}
                  poster={poster}
                  controls
                  playsInline
                  muted
                  loop
                  preload="metadata"
                  aria-label={t.demoAria}
                />
              ) : poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={poster} alt={t.logoAlt} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#0a0a18] to-[#140a24] px-6 text-center">
                  <PlayCircle aria-hidden="true" className="h-12 w-12 text-violet-300/70" strokeWidth={1.3} />
                  <p className="text-sm font-medium text-white">{t.demoSoon}</p>
                </div>
              )}
            </PhoneFrame>
            <p className="hud-label mt-6 text-center">
              {hasVideo ? t.demo : t.appMobile} · {stellaris.platform[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* ===== Telas ===== */}
      {screens.length > 0 && (
        <section className="relative px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading index="01" label={t.screensKicker} title={t.screensTitle} />
            <ScreenGallery screens={screens} />
          </div>
        </section>
      )}

      {/* ===== Por que criei ===== */}
      <section className="relative px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="02" label={t.whyKicker} title={t.whyTitle} />
          <div className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative max-w-3xl space-y-5 text-[17px] leading-relaxed text-muted">
              {stellaris.whyText[locale].map((paragraph, index) => (
                <p key={index} className={index === 0 ? "text-xl font-medium leading-snug tracking-tight text-fg sm:text-2xl" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Por que o nome ===== */}
      <section className="relative px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="03" label={t.nameKicker} title={t.nameTitle} />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="glass relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-2">
              <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-accent-2/15 blur-3xl" />
              <dl className="relative space-y-6">
                {[
                  [t.nameTerms.origin, stellaris.name.origin[locale]],
                  [t.nameTerms.meaning, stellaris.name.meaning[locale]],
                  [t.nameTerms.root, stellaris.name.root[locale]],
                ].map(([term, value]) => (
                  <div key={term}>
                    <dt className="hud-label">{term}</dt>
                    <dd className="mt-1.5 text-lg font-medium text-fg">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="relative mt-10 text-sm tracking-[0.3em] text-subtle" aria-hidden="true">
                stel·la·ris
              </p>
            </div>

            <div className="glass rounded-3xl p-7 sm:p-9 lg:col-span-3">
              <Sparkles aria-hidden="true" className="h-6 w-6 text-accent" strokeWidth={1.5} />
              <div className="mt-5 space-y-5 text-[17px] leading-relaxed text-muted">
                {stellaris.name.text[locale].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Funcionalidades + próximas missões ===== */}
      <section className="relative px-4 pb-28 pt-20 sm:pb-36">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="04" label={t.featuresKicker} title={t.featuresTitle} />
          <div className="grid gap-6 lg:grid-cols-3">
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {stellaris.features[locale].map((feature) => (
                <li key={feature.title} className="glass rounded-2xl p-6">
                  <h3 className="font-medium tracking-tight text-fg">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-subtle">{feature.text}</p>
                </li>
              ))}
            </ul>

            <div className="glass rounded-2xl border-dashed p-6">
              <p className="hud-label text-accent">{t.roadmap}</p>
              <ul className="mt-5 space-y-4">
                {stellaris.roadmap[locale].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgb(var(--accent)/0.9)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
