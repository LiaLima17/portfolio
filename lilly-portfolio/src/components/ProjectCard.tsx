"use client";

import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { statusInfo, type Project } from "@/data/projects";

type ProjectLinkProps = {
  href: string;
  label: string;
  primary?: boolean;
  children: ReactNode;
};

/** Botão de link do projeto. */
function ProjectLink({ href, label, primary = false, children }: ProjectLinkProps) {
  const base =
    "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition duration-300";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${base} ${
        primary
          ? "border border-violet-400/40 bg-violet-500/15 text-white hover:border-violet-300/70 hover:bg-violet-500/25 hover:shadow-[0_0_24px_rgba(139,92,246,0.45)]"
          : "btn-ghost"
      }`}
    >
      {children}
    </a>
  );
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const Icon = project.icon;
  const status = statusInfo[project.status];

  // O brilho do card acompanha o ponteiro.
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={onPointerMove}
      style={{ "--glow": project.glow } as CSSProperties}
      className="glass group relative flex flex-col overflow-hidden rounded-3xl p-6 transition duration-500 hover:-translate-y-1.5 hover:border-white/20 sm:p-7"
    >
      {/* Holofote que segue o ponteiro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgba(var(--glow), 0.16), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "linear-gradient(90deg, transparent, rgba(var(--glow), 0.9), transparent)" }}
      />

      <div className="relative flex items-start justify-between">
        <span
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition duration-500 group-hover:scale-105"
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
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: `rgb(${status.color})`, boxShadow: `0 0 8px rgba(${status.color}, 0.9)` }}
            />
            {status.label}
          </span>
          <span className="text-sm font-medium tabular-nums tracking-[0.2em] text-slate-500">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {project.image && (
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`Tela do ${project.name}`}
            loading="lazy"
            className="aspect-video w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="relative mt-7 flex-1">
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

      {/* Link para a página de case: só aparece se o projeto tiver caseStudy */}
      {project.caseStudy && (
        <Link
          href={project.caseStudy}
          aria-label={`Ver o case completo do ${project.name}`}
          className="group/case relative z-10 mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-500 transition group-hover/case:text-slate-300">
            vídeo · telas · história
          </span>
          <span
            className="inline-flex items-center gap-2 text-sm font-medium transition group-hover/case:text-white"
            style={{ color: `rgb(${project.glow})` }}
          >
            Ver case
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border transition duration-300 group-hover/case:translate-x-1"
              style={{
                borderColor: `rgba(${project.glow}, 0.35)`,
                background: `rgba(${project.glow}, 0.1)`,
                boxShadow: `0 0 20px rgba(${project.glow}, 0.25)`,
              }}
            >
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </span>
        </Link>
      )}

      {/* Os botões só aparecem quando o link existe em src/data/projects.ts */}
      {(project.github || project.live) && (
        <div className="relative mt-7 flex gap-3">
          {project.github && (
            <ProjectLink href={project.github} label={`Código do ${project.name} no GitHub`}>
              <Github aria-hidden="true" className="h-4 w-4" />
              GitHub
            </ProjectLink>
          )}
          {project.live && (
            <ProjectLink href={project.live} label={`Abrir ${project.name} ao vivo`} primary>
              Ao vivo
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </ProjectLink>
          )}
        </div>
      )}
    </article>
  );
}