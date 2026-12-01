"use client";

import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import SectionHeading from "./SectionHeading";

type Item = { period: string; role: string; org: string; text?: string };

/** Uma coluna da linha do tempo (trabalho ou formação). */
function Timeline({ title, icon: Icon, items }: { title: string; icon: LucideIcon; items: readonly Item[] }) {
  return (
    <div className="glass rounded-3xl p-7 sm:p-9">
      <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-fg">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
        </span>
        {title}
      </h3>

      {/* Linha do tempo: uma "órbita" vertical com um astro em cada item */}
      <ol className="relative mt-8 space-y-8 border-l border-line/15 pl-7">
        {items.map((item) => (
          <li key={item.role} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.9)]"
            />
            <p className="hud-label text-accent">{item.period}</p>
            <p className="mt-2 text-lg font-medium leading-snug tracking-tight text-fg">{item.role}</p>
            <p className="mt-0.5 text-sm text-subtle">{item.org}</p>
            {item.text && <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  const { t } = useI18n();

  return (
    <section id="experiencia" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" label={t.experience.kicker} title={t.experience.title} />
        <div className="grid gap-6 lg:grid-cols-2">
          <Timeline title={t.experience.workTitle} icon={Briefcase} items={t.experience.work} />
          <Timeline title={t.experience.eduTitle} icon={GraduationCap} items={t.experience.education} />
        </div>
      </div>
    </section>
  );
}
