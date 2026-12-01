"use client";

import type { CSSProperties } from "react";
import { constellations } from "@/data/skills";
import { fmt } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { SKILL_FILTER_EVENT } from "./Projects";
import SectionHeading from "./SectionHeading";

const starSize = { 1: "h-1.5 w-1.5", 2: "h-2 w-2", 3: "h-2.5 w-2.5" } as const;

/** Clicar numa estrela destaca os projetos que usam aquela tecnologia e leva até eles. */
function filterProjects(skill: string) {
  window.dispatchEvent(new CustomEvent<string>(SKILL_FILTER_EVENT, { detail: skill }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("projetos")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

/** Skills como constelações: cada tecnologia é uma estrela, cada área é um desenho no céu. */
export default function Skills() {
  const { locale, t } = useI18n();

  return (
    <section id="skills" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" label={t.skills.kicker} title={t.skills.title} />
        <p className="-mt-4 mb-10 max-w-xl text-sm text-subtle">{t.skills.hint}</p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {constellations.map((constellation) => (
            <article
              key={constellation.id}
              style={{ "--tone": constellation.color } as CSSProperties}
              className="glass group relative overflow-hidden rounded-3xl p-6 transition duration-500 hover:border-line/20 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                style={{ background: "rgba(var(--tone), 0.22)" }}
              />

              <header className="relative">
                <p className="hud-label" style={{ color: "rgb(var(--tone))" }}>
                  {constellation.area[locale]}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-fg">{constellation.name[locale]}</h3>
              </header>

              {/* Céu da constelação */}
              <div className="relative mt-6 h-60">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full overflow-visible"
                >
                  {constellation.links.map(([from, to]) => {
                    const a = constellation.stars[from];
                    const b = constellation.stars[to];
                    return (
                      <line
                        key={`${from}-${to}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        vectorEffect="non-scaling-stroke"
                        strokeWidth={1}
                        strokeDasharray="1 5"
                        strokeLinecap="round"
                        className="opacity-35 transition-opacity duration-500 group-hover:opacity-90"
                        style={{ stroke: "rgb(var(--tone))" }}
                      />
                    );
                  })}
                </svg>

                <ul aria-label={fmt(t.skills.techOf, { group: constellation.name[locale] })}>
                  {constellation.stars.map((star, index) => {
                    const label = star.label?.[locale] ?? star.name;
                    return (
                      <li
                        key={star.name}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${star.x}%`, top: `${star.y}%` }}
                      >
                        <button
                          type="button"
                          onClick={() => filterProjects(star.name)}
                          title={fmt(t.skills.filter, { skill: label })}
                          className="group/star relative block rounded-full p-1.5 outline-offset-2"
                        >
                          <span
                            aria-hidden="true"
                            className={`block animate-twinkle rounded-full bg-fg transition-transform duration-300 group-hover/star:scale-150 ${starSize[star.size]}`}
                            style={{
                              boxShadow: "0 0 10px 2px rgba(var(--tone), 0.9), 0 0 26px 6px rgba(var(--tone), 0.35)",
                              animationDelay: `${index * 0.45}s`,
                            }}
                          />
                          <span className="absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-muted transition-colors [text-shadow:0_1px_8px_rgb(var(--bg))] group-hover/star:text-fg">
                            {label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
