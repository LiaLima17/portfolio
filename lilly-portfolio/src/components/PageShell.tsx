import { ArrowUpRight, Instagram } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

/** Casca editorial das páginas internas: bloco sólido, respiro e título Cormorant. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="bg-paper px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12">
      <div className="relative mx-auto max-w-6xl">{children}</div>
    </main>
  );
}

export function PageTitle({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro: string;
}) {
  return (
      <header className="max-w-4xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-violet">{kicker}</p>
        <h1 className="mt-5 font-serif text-[clamp(3.4rem,9vw,6.8rem)] font-medium leading-[0.92] tracking-[-0.025em] text-plum">
          {title}
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate sm:text-xl">{intro}</p>
      </header>
  );
}

export function InstagramCta({ text }: { text: string }) {
  return (
    <Reveal className="mt-20">
      <div className="flex flex-col items-start gap-6 rounded-3xl bg-violet px-6 py-9 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-2xl font-serif text-3xl italic leading-tight text-white sm:text-4xl">{text}</p>
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary shrink-0"
        >
          <Instagram aria-hidden="true" className="h-4 w-4" />
          Chamar no Instagram
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </Reveal>
  );
}
