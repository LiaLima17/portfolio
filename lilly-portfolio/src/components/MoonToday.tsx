"use client";

import { useEffect, useState } from "react";

/**
 * Fase da Lua de hoje, calculada no navegador a partir do ciclo sinódico médio
 * (29,53 dias, contado de uma lua nova de referência). É uma aproximação: pode
 * divergir algumas horas das efemérides oficiais.
 */

const SYNODIC_DAYS = 29.530588853;
const REFERENCE_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

type Moon = { fraction: number; illumination: number; name: string; daysToFull: number };

function moonNow(): Moon {
  const days = (Date.now() - REFERENCE_NEW_MOON) / 86_400_000;
  const fraction = (((days % SYNODIC_DAYS) + SYNODIC_DAYS) % SYNODIC_DAYS) / SYNODIC_DAYS;
  const illumination = (1 - Math.cos(2 * Math.PI * fraction)) / 2;
  const name =
    fraction < 0.03 || fraction > 0.97
      ? "Lua nova"
      : fraction < 0.22
        ? "Lua crescente"
        : fraction < 0.28
          ? "Quarto crescente"
          : fraction < 0.47
            ? "Gibosa crescente"
            : fraction < 0.53
              ? "Lua cheia"
              : fraction < 0.72
                ? "Gibosa minguante"
                : fraction < 0.78
                  ? "Quarto minguante"
                  : "Lua minguante";
  const daysToFull = ((0.5 - fraction + 1) % 1) * SYNODIC_DAYS;
  return { fraction, illumination, name, daysToFull };
}

/** Desenho da parte iluminada, como vista do hemisfério sul (crescente iluminada à esquerda). */
function litPath(fraction: number) {
  const waxing = fraction <= 0.5;
  const half = waxing ? fraction : 1 - fraction; // 0 = nova, 0.5 = cheia
  const rx = 40 * Math.abs(Math.cos(2 * Math.PI * half));
  const sweep = half < 0.25 ? 0 : 1;
  return {
    d: `M 50 10 A 40 40 0 0 1 50 90 A ${rx.toFixed(2)} 40 0 0 ${sweep} 50 10 Z`,
    mirror: waxing,
  };
}

export default function MoonToday() {
  // Calculado só no navegador, para valer a data de quem está vendo.
  const [moon, setMoon] = useState<Moon | null>(null);
  useEffect(() => setMoon(moonNow()), []);

  const lit = moon ? litPath(moon.fraction) : null;

  return (
    <article className="glass relative flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-indigo-400/15 blur-3xl"
      />
      <p className="hud-label relative text-sky-300/90">céu de hoje</p>

      <div className="relative mt-6 flex flex-1 flex-col items-center justify-center text-center">
        <svg viewBox="0 0 100 100" role="img" aria-label={moon ? moon.name : "Lua"} className="h-36 w-36">
          <defs>
            <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
              <stop offset="70%" stopColor="rgba(199,210,254,0.16)" />
              <stop offset="100%" stopColor="rgba(199,210,254,0)" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="50" fill="url(#moon-glow)" />
          <circle cx="50" cy="50" r="40" fill="#11132a" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
          {lit && (
            <path d={lit.d} fill="#e8ecff" transform={lit.mirror ? "translate(100 0) scale(-1 1)" : undefined} />
          )}
        </svg>

        <p className="mt-6 text-2xl font-semibold tracking-tight text-white">{moon ? moon.name : "Calculando..."}</p>
        {moon && (
          <dl className="mt-5 flex gap-8">
            <div>
              <dt className="hud-label">Iluminação</dt>
              <dd className="mt-1 text-lg font-medium tabular-nums text-slate-100">
                {Math.round(moon.illumination * 100)}%
              </dd>
            </div>
            <div>
              <dt className="hud-label">Próxima cheia</dt>
              <dd className="mt-1 text-lg font-medium tabular-nums text-slate-100">
                {moon.daysToFull < 1 ? "hoje" : `em ${Math.round(moon.daysToFull)} dias`}
              </dd>
            </div>
          </dl>
        )}
      </div>

      <p className="relative mt-6 text-center text-xs leading-relaxed text-slate-400">
        Fase aproximada, vista do hemisfério sul.
      </p>
    </article>
  );
}
