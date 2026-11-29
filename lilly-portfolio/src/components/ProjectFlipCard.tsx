"use client";

import { ArrowRight, ArrowUpRight, Github, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { statusInfo, type Project } from "@/data/projects";

// Fundo sólido em vez do .glass: o desfoque (backdrop-filter) pode quebrar o 3D em alguns navegadores.
const face =
  "backface-hidden [grid-area:1/1] flex flex-col rounded-3xl border border-white/10 bg-[#070716]/90 p-6 shadow-2xl shadow-black/40 sm:p-7";

const btnGhost =
  "btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium";

type Props = { project: Project; index: number };

export default function ProjectFlipCard({ project, index }: Props) {
  const [flipped, setFlipped] = useState(false);
  const Icon = project.icon;
  const status = statusInfo[project.status];

  // Botão colorido com a cor de cada projeto.
  const accent: CSSProperties = {
    borderColor: `rgba(${project.glow}, 0.4)`,
    background: `rgba(${project.glow}, 0.12)`,
  };

  return (
    <article className="perspective" style={{ "--glow": project.glow } as CSSProperties} aria-label={project.name}>
      {/* Este é o elemento que gira. As duas faces ficam empilhadas dentro dele. */}
      <div
        className={`preserve-3d grid h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* ---------------- FRENTE ---------------- */}
        <div className={face} inert={flipped}>
          <div className="flex items-start justify-between">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]"
              style={{ color: `rgb(${project.glow})`, boxShadow: `0 0 32px rgba(${project.glow}, 0.22)` }}
            >
              <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
            </span>

            <div className="flex items-center gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em]"
                style={{
                  color: `rgb(${status.color})`,
                  borderColor: `rgba(${status.color}, 0.3)`,
                  background: `rgba(${status.color}, 0.08)`,
                }}
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: `rgb(${status.color})` }} />
                {status.label}
              </span>
              <span className="text-sm font-medium tabular-nums tracking-[0.2em] text-slate-500">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>

          {project.image && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={`Tela do ${project.name}`}
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
            </div>
          )}

          <div className="mt-6 flex-1">
            <p className="hud-label" style={{ color: `rgba(${project.glow}, 0.9)` }}>
              {project.kind}
            </p>
            <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white">{project.name}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{project.description}</p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium text-white transition hover:brightness-125"
              style={accent}
            >
              Ver detalhes
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
            </button>

            {project.caseStudy && (
              <Link href={project.caseStudy} className={btnGhost}>
                Ver case
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {/* ---------------- VERSO ---------------- */}
        <div className={`${face} rotate-y-180`} inert={!flipped}>
          <p className="hud-label" style={{ color: `rgba(${project.glow}, 0.9)` }}>
            {project.kind}
          </p>
          <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white">{project.name}</h3>

          <div className="mt-6 flex-1 space-y-6">
            <div>
              <p className="hud-label">Desafio</p>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                {project.challenge ?? project.description}
              </p>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <div>
                <p className="hud-label">O que eu fiz</p>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: `rgb(${project.glow})` }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium text-white transition hover:brightness-125"
                style={accent}
              >
                Ao vivo
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            <button type="button" onClick={() => setFlipped(false)} className={`${btnGhost} ml-auto`}>
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              Voltar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}