"use client";

import { ArrowUpRight, GraduationCap } from "lucide-react";
import { useState } from "react";
import { devProjects } from "@/data/content";

const filters = [
  { id: "todos", label: "Todos" },
  { id: "casa", label: "Feitos em casa" },
  { id: "previas", label: "Prévias e conceitos" },
  { id: "sala", label: "Sala de aula" },
] as const;

type FilterId = (typeof filters)[number]["id"];

export default function DevExplorer() {
  const [filter, setFilter] = useState<FilterId>("todos");
  const visible =
    filter === "todos" || filter === "sala"
      ? devProjects
      : devProjects.filter((project) => project.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar projetos">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === item.id
                ? "bg-violet text-white"
                : "border border-lilac/40 bg-white text-slate hover:border-violet hover:text-violet"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filter === "sala" ? (
        <div className="mt-10 rounded-3xl border border-dashed border-lilac/50 bg-cloud p-8 sm:p-12">
          <GraduationCap aria-hidden="true" className="h-8 w-8 text-violet" strokeWidth={1.5} />
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-plum">
            Projetos de sala entram aqui
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate">
            Estou organizando os projetos desenvolvidos em sala de aula para publicar com nome,
            contexto e link de cada um. Enquanto isso, os projetos feitos em casa e as prévias já
            estão nas outras abas, com status honesto em cada card.
          </p>
          <button
            type="button"
            onClick={() => setFilter("casa")}
            className="btn-ghost mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Ver projetos feitos em casa
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-5 pb-10 md:grid-cols-2">
          {visible.map((project, index) => (
            <li key={project.name} className={`flex flex-col rounded-3xl border border-lilac/35 p-7 sm:p-9 ${index % 2 ? "bg-cloud" : "bg-white shadow-[0_18px_50px_rgba(90,59,140,0.07)]"}`}>
              {project.image && (
                <div className="mb-6 overflow-hidden rounded-2xl border border-lilac/35">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt={`Prévia do projeto ${project.name}`} loading="lazy" className="aspect-video w-full object-cover" />
                </div>
              )}
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate/80">
                  {project.kind}
                </p>
                <span className="shrink-0 rounded-full border border-lilac/50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-plum">
                  {project.status}
                </span>
              </div>
              <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight text-plum">{project.name}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-slate">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-lilac/35 px-2.5 py-1 text-xs text-slate/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link}
                  {...(project.link.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-plum transition hover:text-plum"
                >
                  {project.linkLabel ?? "Abrir"}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
