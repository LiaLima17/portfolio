import { Gamepad2 } from "lucide-react";
import { esportsArts, esportsServices } from "@/data/esports";
import QuoteButton from "./QuoteButton";
import SectionHeading from "./SectionHeading";

/** Seção de e-sports: a "nebulosa" do site, com cores mais quentes que o resto. */
export default function Esports() {
  return (
    <section id="esports" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" label="e-sports" title="Nebulosa competitiva" />

        <div className="glass relative overflow-hidden rounded-[2rem] p-7 sm:p-12">
          {/* Nuvens da nebulosa */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-0 h-80 w-96 rounded-full bg-cyan-400/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-300/70 to-transparent"
          />

          <div className="relative grid gap-10 lg:grid-cols-5 lg:items-center">
            <div className="lg:col-span-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-fuchsia-300/25 bg-fuchsia-400/10 text-fuchsia-200 shadow-[0_0_30px_rgba(232,121,249,0.3)]">
                <Gamepad2 aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <p className="mt-6 text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl">
                Player dentro do jogo,{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                  designer fora dele
                </span>
                .
              </p>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-slate-300">
                Também atuo como designer no cenário de e-sports. Conheço o jogo por dentro, então desenho pensando em
                quem está na partida e em quem está assistindo.
              </p>
            </div>

            <div className="lg:col-span-2">
              <p className="hud-label text-fuchsia-200/90">o que eu crio</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {esportsServices.map((service) => (
                  <li
                    key={service}
                    className="rounded-full border border-fuchsia-300/25 bg-fuchsia-400/[0.07] px-4 py-2 text-sm font-medium text-fuchsia-50"
                  >
                    {service}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <QuoteButton label="Pedir uma arte" />
              </div>
            </div>
          </div>

          {/* A galeria só aparece quando houver artes cadastradas em src/data/esports.ts */}
          {esportsArts.length > 0 && (
            <ul className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {esportsArts.map((art) => (
                <li
                  key={art.image}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-black/30 transition duration-500 hover:-translate-y-1 hover:border-fuchsia-300/40 hover:shadow-[0_0_36px_rgba(232,121,249,0.25)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={`${art.kind}: ${art.title}`}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <p className="truncate text-sm font-medium text-white">{art.title}</p>
                    <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-fuchsia-200/90">
                      {art.kind}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
