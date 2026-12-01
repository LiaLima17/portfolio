"use client";

import { Layers, Orbit, PenTool, Rocket } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import SectionHeading from "./SectionHeading";

/** Um ícone para cada item de about.focus no dicionário, na mesma ordem. */
const icons = [Rocket, Layers, PenTool, Orbit];

export default function About() {
  const { t } = useI18n();

  return (
    <section id="sobre" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" label={t.about.kicker} title={t.about.title} />

        <div className="grid gap-6 lg:grid-cols-5">
          <article className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-3">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative space-y-5 text-[17px] leading-relaxed text-muted">
              <p className="text-2xl font-medium leading-snug tracking-tight text-fg">{t.about.lead}</p>
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {t.about.focus.map(({ title, text }, index) => {
              const Icon = icons[index] ?? Rocket;
              return (
                <li
                  key={title}
                  className="glass group flex items-start gap-4 rounded-2xl p-5 transition duration-300 hover:border-accent/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line/10 bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent transition duration-300 group-hover:shadow-[0_0_24px_rgb(var(--accent-2)/0.45)]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-medium tracking-tight text-fg">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-subtle">{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
