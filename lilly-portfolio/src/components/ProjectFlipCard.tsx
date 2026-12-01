"use client";

import { ArrowRight, ArrowUpRight, Github, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { statusColor, type Project } from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";

// Fundo sólido em vez do .glass: o desfoque (backdrop-filter) pode quebrar o 3D em alguns navegadores.
const face =
  "backface-hidden [grid-area:1/1] relative flex flex-col overflow-hidden rounded-3xl border border-line/10 bg-surface/90 p-6 shadow-2xl shadow-black/20 sm:p-7";

const btnGhost = "btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium";

// Inclinação máxima, em graus.
const MAX_TILT_X = 8;
const MAX_TILT_Y = 10;

type Props = { project: Project; index: number; dimmed?: boolean };

export default function ProjectFlipCard({ project, index, dimmed = false }: Props) {
  const { locale, t } = useI18n();
  const [flipped, setFlipped] = useState(false);
  const tiltRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef(false);

  const Icon = project.icon;
  const color = statusColor[project.status];
  const highlights = project.highlights?.[locale] ?? [];

  // Lê a preferência do sistema uma vez, quando a carta aparece na tela.
  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Inclina a carta e move o brilho conforme a posição do mouse.
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotion.current) return;
    const card = tiltRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width; // 0 = esquerda, 1 = direita
    const y = (event.clientY - bounds.top) / bounds.height; // 0 = topo, 1 = base

    card.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT_X}deg`);
    card.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT_Y}deg`);
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
  };

  // Quando o mouse sai, a carta volta reta.
  const onPointerLeave = () => {
    const card = tiltRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  // Botão colorido com a cor de cada projeto.
  const accent: CSSProperties = {
    borderColor: `rgba(${project.glow}, 0.45)`,
    background: `rgba(${project.glow}, 0.14)`,
  };

  return (
    <article
      className={`perspective group transition duration-500 ${dimmed ? "scale-[0.98] opacity-35 saturate-0" : ""}`}
      style={{ "--glow": project.glow } as CSSProperties}
      aria-label={project.name}
    >
      {/* Camada 1: inclinação com o mouse */}
      <div
        ref={tiltRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="preserve-3d h-full transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
      >
        {/* Camada 2: giro de 180° ao clicar */}
        <div
          className={`preserve-3d grid h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* ---------------- FRENTE ---------------- */}
          <div className={face} inert={flipped}>
            <div className="flex items-start justify-between">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line/10 bg-line/[0.04]"
                style={{ color: `rgb(${project.glow})`, boxShadow: `0 0 32px rgba(${project.glow}, 0.22)` }}
              >
                <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
              </span>

              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em]"
                  style={{
                    color: `rgb(${color})`,
                    borderColor: `rgba(${color}, 0.35)`,
                    background: `rgba(${color}, 0.1)`,
                  }}
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: `rgb(${color})` }} />
                  {t.projects.status[project.status]}
                </span>
                <span className="text-sm font-medium tabular-nums tracking-[0.2em] text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </div>

            {project.image && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-line/10 bg-line/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image} alt={project.name} loading="lazy" className="aspect-video w-full object-cover object-top" />
              </div>
            )}

            <div className="mt-6 flex-1">
              <p className="hud-label" style={{ color: `rgb(${project.glow})` }}>
                {project.kind[locale]}
              </p>
              <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-fg">{project.name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.description[locale]}</p>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.projects.tech}>
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line/10 bg-line/[0.04] px-3 py-1 text-xs font-medium text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-line/10 pt-5">
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium text-fg transition hover:brightness-110"
                style={accent}
              >
                {t.projects.details}
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
              </button>

              {project.caseStudy && (
                <Link href={`/${locale}${project.caseStudy}`} className={btnGhost}>
                  {t.projects.case}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </div>

            {/* Brilho da frente: segue o mouse */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--glow), 0.16), transparent 60%)",
              }}
            />
          </div>

          {/* ---------------- VERSO ---------------- */}
          <div className={`${face} rotate-y-180`} inert={!flipped}>
            <p className="hud-label" style={{ color: `rgb(${project.glow})` }}>
              {project.kind[locale]}
            </p>
            <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-fg">{project.name}</h3>

            <div className="mt-6 flex-1 space-y-6">
              <div>
                <p className="hud-label">{t.projects.challenge}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {project.challenge?.[locale] ?? project.description[locale]}
                </p>
              </div>

              {highlights.length > 0 && (
                <div>
                  <p className="hud-label">{t.projects.did}</p>
                  <ul className="mt-3 space-y-2.5">
                    {highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: `rgb(${project.glow})` }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-line/10 pt-5">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                  <Github aria-hidden="true" className="h-4 w-4" />
                  {t.projects.code}
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium text-fg transition hover:brightness-110"
                  style={accent}
                >
                  {t.projects.live}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
              <button type="button" onClick={() => setFlipped(false)} className={`${btnGhost} ml-auto`}>
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
                {t.projects.back}
              </button>
            </div>

            {/* Brilho do verso: espelhado, porque esta face está girada 180° */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(380px circle at calc(100% - var(--mx, 50%)) var(--my, 50%), rgba(var(--glow), 0.16), transparent 60%)",
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
