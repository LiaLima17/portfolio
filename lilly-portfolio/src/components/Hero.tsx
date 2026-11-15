import { ArrowDown } from "lucide-react";
import { site } from "@/lib/site";
import QuoteButton from "./QuoteButton";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center px-4 pb-20 pt-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p
            className="hud-label inline-flex items-center gap-3 animate-rise-in text-sky-300/90"
            style={{ animationDelay: "80ms" }}
          >
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-sky-400 to-transparent" />
            sistema online · portfólio 2026
          </p>

          <h1
            className="mt-6 animate-rise-in text-[clamp(4.5rem,17vw,11rem)] font-bold leading-[0.85] tracking-[-0.05em]"
            style={{ animationDelay: "160ms" }}
          >
            <span className="bg-gradient-to-br from-white via-sky-100 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_45px_rgba(129,140,248,0.35)]">
              {site.name}
            </span>
          </h1>

          <p
            className="mt-6 animate-rise-in text-xl font-medium tracking-tight text-white sm:text-2xl"
            style={{ animationDelay: "240ms" }}
          >
            Full-Stack Developer <span className="text-violet-400">&amp;</span> UI/UX Designer
          </p>

          <p
            className="mt-4 max-w-xl animate-rise-in text-base leading-relaxed text-slate-400 sm:text-lg"
            style={{ animationDelay: "320ms" }}
          >
            {site.tagline}
          </p>

          <div className="mt-10 flex animate-rise-in flex-wrap items-center gap-4" style={{ animationDelay: "400ms" }}>
            <QuoteButton />
            <a href="#projetos" className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium">
              Ver projetos
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Linha de telemetria: coordenadas reais de Sagitário A*, o buraco negro no centro da Via Láctea. */}
        <dl
          className="mt-16 flex animate-rise-in flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6"
          style={{ animationDelay: "520ms" }}
        >
          {[
            ["Alvo", "Sgr A*"],
            ["Ascensão reta", "17h 45m 40s"],
            ["Declinação", "−29° 00′ 28″"],
            ["Status", "Aberta a novos projetos"],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="hud-label text-slate-500">{term}</dt>
              <dd className="mt-1 text-sm font-medium tabular-nums text-slate-200">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
