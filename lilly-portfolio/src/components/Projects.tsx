"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { fmt } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import ProjectFlipCard from "./ProjectFlipCard";
import SectionHeading from "./SectionHeading";

/** Evento disparado pelas estrelas da seção Tecnologias (Skills.tsx). */
export const SKILL_FILTER_EVENT = "skill:filter";

export default function Projects() {
  const { t } = useI18n();
  // Tecnologia escolhida nas constelações; null = mostrar todos sem destaque.
  const [skill, setSkill] = useState<string | null>(null);

  useEffect(() => {
    const onFilter = (event: Event) => setSkill((event as CustomEvent<string | null>).detail);
    window.addEventListener(SKILL_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(SKILL_FILTER_EVENT, onFilter);
  }, []);

  const matches = skill ? projects.filter((project) => project.tags.includes(skill)).length : projects.length;

  return (
    <section id="projetos" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" label={t.projects.kicker} title={t.projects.title} />

        {skill && (
          <div className="-mt-4 mb-8 flex flex-wrap items-center gap-3" aria-live="polite">
            <p className="text-sm text-muted">
              {matches > 0 ? fmt(t.projects.filtering, { skill }) : fmt(t.projects.noMatch, { skill })}
            </p>
            <button
              type="button"
              onClick={() => setSkill(null)}
              className="btn-ghost inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
              {t.projects.clear}
            </button>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectFlipCard
              key={project.id}
              project={project}
              index={index}
              dimmed={skill !== null && !project.tags.includes(skill)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
