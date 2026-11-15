"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import type { Project } from "@/data/projects";

type ProjectLinkProps = {
  href?: string;
  label: string;
  primary?: boolean;
  children: ReactNode;
};

/** Botão de link. Sem URL cadastrada, aparece desativado com o aviso "em breve". */
function ProjectLink({ href, label, primary = false, children }: ProjectLinkProps) {
  const base =
    "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition duration-300";

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link em breve"
        className={`${base} cursor-not-allowed border border-dashed border-white/10 text-slate-500`}
      >
        {children}
        <span className="text-[10px] uppercase tracking-[0.16em]">em breve</span>
      </span>
    );
  }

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
        <span className="text-sm font-medium tabular-nums tracking-[0.2em] text-slate-600">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative mt-7 flex-1">
        <p className="hud-label" style={{ color: `rgba(${project.glow}, 0.9)` }}>
          {project.kind}
        </p>
        <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white">{project.name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{project.description}</p>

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

      <div className="relative mt-7 flex gap-3">
        <ProjectLink href={project.github} label={`Código do ${project.name} no GitHub`}>
          <Github aria-hidden="true" className="h-4 w-4" />
          GitHub
        </ProjectLink>
        <ProjectLink href={project.live} label={`Abrir ${project.name} ao vivo`} primary>
          Ao vivo
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </ProjectLink>
      </div>
    </article>
  );
}
