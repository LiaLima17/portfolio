"use client";

import { ArrowDown, FileText, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/lib/site";
import Telescope from "./Telescope";

const btnPrimary =
  "inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-6 py-3.5 font-medium text-fg transition duration-300 hover:border-accent/70 hover:bg-accent/25";

const btnGhost = "btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium";

export default function Hero() {
  const { locale, t } = useI18n();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center px-4 pb-20 pt-32">
      {/* Tema claro: a galáxia aparece na luneta. No escuro ela já está no céu de fundo. */}
      <Telescope label={t.hero.telescope} />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          {/* Rótulo pequeno: a estética espacial fica aqui, discreta */}
          <p className="hud-label inline-flex animate-rise-in items-center gap-3 text-accent" style={{ animationDelay: "80ms" }}>
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
            {t.hero.kicker}
          </p>

          <h1
            className="mt-6 animate-rise-in text-[clamp(3.5rem,12vw,8rem)] font-bold leading-[0.9] tracking-[-0.05em]"
            style={{ animationDelay: "160ms" }}
          >
            <span className="bg-gradient-to-br from-fg via-fg to-accent bg-clip-text text-transparent">{site.name}</span>
          </h1>

          <p className="mt-5 animate-rise-in text-xl font-medium tracking-tight text-fg sm:text-2xl" style={{ animationDelay: "240ms" }}>
            {t.role}
          </p>

          <p className="mt-4 max-w-xl animate-rise-in text-lg leading-relaxed text-muted" style={{ animationDelay: "320ms" }}>
            {t.pitch}
          </p>

          <p
            className="mt-6 inline-flex animate-rise-in items-center gap-2 rounded-full border border-success/25 bg-success/[0.06] px-3 py-1.5 text-sm text-success"
            style={{ animationDelay: "360ms" }}
          >
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            {t.hero.available}
          </p>

          <div className="mt-10 flex animate-rise-in flex-wrap items-center gap-3 sm:gap-4" style={{ animationDelay: "400ms" }}>
            <Link href={`/${locale}#projetos`} className={btnPrimary}>
              {t.hero.ctaProjects}
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </Link>

            {site.socials.github && (
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
            )}

            {site.socials.linkedin && (
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </a>
            )}

            {site.resume && (
              <a href={site.resume} download className={btnGhost}>
                <FileText aria-hidden="true" className="h-4 w-4" />
                {t.hero.resume}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
