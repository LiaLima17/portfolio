import { ArrowDown, FileText, Github } from "lucide-react";
import { site } from "@/lib/site";

const btnPrimary =
  "inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/15 px-6 py-3.5 font-medium text-white transition duration-300 hover:border-sky-300/70 hover:bg-sky-500/25";

const btnGhost = "btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center px-4 pb-20 pt-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          {/* Rótulo pequeno: a estética espacial fica aqui, discreta */}
          <p
            className="hud-label inline-flex items-center gap-3 animate-rise-in text-sky-300/90"
            style={{ animationDelay: "80ms" }}
          >
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-sky-400 to-transparent" />
            {"// portfólio · 2026"}
          </p>

          <h1
            className="mt-6 animate-rise-in text-[clamp(3.5rem,12vw,8rem)] font-bold leading-[0.9] tracking-[-0.05em]"
            style={{ animationDelay: "160ms" }}
          >
            <span className="bg-gradient-to-br from-white via-sky-100 to-sky-400 bg-clip-text text-transparent">
              {site.name}
            </span>
          </h1>

          <p
            className="mt-5 animate-rise-in text-xl font-medium tracking-tight text-white sm:text-2xl"
            style={{ animationDelay: "240ms" }}
          >
            {site.role}
          </p>

          <p
            className="mt-4 max-w-xl animate-rise-in text-lg leading-relaxed text-slate-300"
            style={{ animationDelay: "320ms" }}
          >
            {site.pitch}
          </p>

          {/* Status: substitui a telemetria do Sgr A* */}
          <p
            className="mt-6 inline-flex animate-rise-in items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-1.5 text-sm text-emerald-300"
            style={{ animationDelay: "360ms" }}
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
            Disponível para vagas júnior · presencial, híbrido ou remoto
          </p>

          <div className="mt-10 flex animate-rise-in flex-wrap items-center gap-4" style={{ animationDelay: "400ms" }}>
            <a href="#projetos" className={btnPrimary}>
              Ver projetos
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>

            {site.socials.github && (
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
            )}

            {site.resume && (
              <a href={site.resume} download className={btnGhost}>
                <FileText aria-hidden="true" className="h-4 w-4" />
                Currículo
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}