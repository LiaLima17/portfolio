import type { CSSProperties } from "react";
import { constellations } from "@/data/skills";
import SectionHeading from "./SectionHeading";

const starSize = { 1: "h-1.5 w-1.5", 2: "h-2 w-2", 3: "h-2.5 w-2.5" } as const;

/** Skills como constelações: cada tecnologia é uma estrela, cada área é um desenho no céu. */
export default function Skills() {
  return (
    <section id="skills" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">        <SectionHeading index="02" label="mapa de constelações" title="Tecnologias" />


        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {constellations.map((constellation) => (
            <article
              key={constellation.id}
              style={{ "--tone": constellation.color } as CSSProperties}
              className="glass group relative overflow-hidden rounded-3xl p-6 transition duration-500 hover:border-white/20 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                style={{ background: "rgba(var(--tone), 0.22)" }}
              />

              <header className="relative">
                <p className="hud-label" style={{ color: "rgba(var(--tone), 0.95)" }}>
                  {constellation.area}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">{constellation.name}</h3>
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

                <ul aria-label={`Tecnologias de ${constellation.name}`}>
                  {constellation.stars.map((star, index) => (
                    <li
                      key={star.name}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${star.x}%`, top: `${star.y}%` }}
                    >
                      <span
                        aria-hidden="true"
                        className={`block animate-twinkle rounded-full bg-white ${starSize[star.size]}`}
                        style={{
                          boxShadow: "0 0 10px 2px rgba(var(--tone), 0.9), 0 0 26px 6px rgba(var(--tone), 0.35)",
                          animationDelay: `${index * 0.45}s`,
                        }}
                      />
                      <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-slate-200 [text-shadow:0_1px_8px_rgba(2,2,8,0.9)]">
                        {star.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
