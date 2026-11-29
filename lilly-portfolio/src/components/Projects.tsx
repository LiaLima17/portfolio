"use client";

import { projects } from "@/data/projects";
import ProjectFlipCard from "./ProjectFlipCard";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projetos" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" label="missões" title="Projetos" />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
                   <ProjectFlipCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}