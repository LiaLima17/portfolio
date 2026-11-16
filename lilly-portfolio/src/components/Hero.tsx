import { ArrowDown } from "lucide-react";
import { site } from "@/lib/site";
import QuoteButton from "./QuoteButton";
import Telemetry from "./Telemetry";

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
            portfólio 2026 · dev &amp; design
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
            className="mt-5 max-w-xl animate-rise-in text-lg leading-relaxed text-slate-100 sm:text-xl"
            style={{ animationDelay: "320ms" }}
          >
            {site.pitch}
          </p>

          <p
            className="mt-2 max-w-xl animate-rise-in text-base leading-relaxed text-slate-300"
            style={{ animationDelay: "360ms" }}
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

        <Telemetry />
      </div>
    </section>
  );
}
