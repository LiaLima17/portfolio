"use client";

import { useRef, type CSSProperties } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/lib/site";

/**
 * Faixas da galáxia da entrada. Cada faixa é um anel com dois "braços" (conic-gradient);
 * girar cada anel um pouco mais que o anterior cria o desenho de espiral.
 */
const bands = [
  { from: 10, to: 26, turn: 0 },
  { from: 22, to: 38, turn: 32 },
  { from: 34, to: 50, turn: 64 },
  { from: 46, to: 62, turn: 96 },
];

function bandStyle({ from, to, turn }: (typeof bands)[number]): CSSProperties {
  const ring = `radial-gradient(circle, transparent ${from}%, black ${from + 4}%, black ${to - 4}%, transparent ${to}%)`;
  return {
    background:
      "conic-gradient(from 0deg, transparent 0deg, rgb(125 211 252 / 0.75) 35deg, rgb(99 102 241 / 0.25) 80deg, transparent 120deg, transparent 180deg, rgb(125 211 252 / 0.75) 215deg, rgb(99 102 241 / 0.25) 260deg, transparent 300deg)",
    WebkitMaskImage: ring,
    maskImage: ring,
    transform: `rotate(${turn}deg)`,
  };
}

/**
 * Entrada "ignição": a galáxia se forma girando e o nome aparece, em menos de 2,5 segundos.
 * - Aparece só na primeira visita da sessão (o script do layout coloca data-intro="off" nas outras).
 * - Nunca aparece para quem pediu menos movimento no sistema.
 * - Tem botão "Pular", e a página já está carregada por baixo.
 * Toda a animação é CSS (globals.css, seção "Entrada"), então funciona até sem JavaScript.
 */
export default function Intro() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  const finish = () => ref.current?.setAttribute("data-done", "");

  return (
    <div
      ref={ref}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) finish();
      }}
      className="intro fixed inset-0 z-[60] flex flex-col items-center justify-center bg-bg"
    >
      <div aria-hidden="true" className="relative flex h-72 w-72 items-center justify-center">
        {/* Halo azul */}
        <div className="intro-core absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(56_189_248/0.22),transparent_65%)]" />

        {/* Galáxia inclinada: os anéis giram juntos dentro dela */}
        <div className="absolute h-72 w-72 [transform:rotate(-22deg)_scaleY(0.45)]">
          <div className="intro-galaxy relative h-full w-full blur-[3px]">
            {bands.map((band) => (
              <div key={band.from} className="absolute inset-0 rounded-full" style={bandStyle(band)} />
            ))}
          </div>
        </div>

        {/* Núcleo quente */}
        <div className="intro-core relative h-10 w-10 rounded-full bg-[radial-gradient(circle,#fffaf0_0%,#fde0b4_35%,rgb(251_191_36/0.35)_60%,transparent_75%)] shadow-[0_0_60px_18px_rgb(253_224_180/0.35)]" />
      </div>

      <div className="intro-text -mt-4 text-center">
        <p className="text-4xl font-bold tracking-[-0.04em] text-fg sm:text-5xl">{site.name}</p>
        <p className="hud-label mt-3">{t.role}</p>
      </div>

      <button type="button" onClick={finish} className="btn-ghost absolute bottom-6 right-6 rounded-full px-4 py-2 text-sm font-medium">
        {t.intro.skip}
      </button>
    </div>
  );
}
