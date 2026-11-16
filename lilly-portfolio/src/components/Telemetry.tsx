"use client";

import { useEffect, useState } from "react";

/**
 * Linha de telemetria do hero. Parte das coordenadas reais de Sagitário A*, o buraco negro
 * no centro da Via Láctea, e "desvia a mira" alguns segundos conforme o ponteiro se move,
 * como um telescópio sendo apontado. Sem mouse (celular), mostra as coordenadas reais.
 */

const RA_SECONDS = 17 * 3600 + 45 * 60 + 40; // 17h 45m 40s
const DEC_ARCSECONDS = 29 * 3600 + 0 * 60 + 28; // −29° 00′ 28″ (em módulo)

const pad = (value: number) => String(value).padStart(2, "0");

function formatRa(total: number) {
  return `${Math.floor(total / 3600)}h ${pad(Math.floor((total % 3600) / 60))}m ${pad(total % 60)}s`;
}

function formatDec(total: number) {
  return `−${Math.floor(total / 3600)}° ${pad(Math.floor((total % 3600) / 60))}′ ${pad(total % 60)}″`;
}

export default function Telemetry() {
  const [offset, setOffset] = useState({ ra: 0, dec: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const ra = Math.round(((event.clientX / window.innerWidth) * 2 - 1) * 24);
        const dec = Math.round(((event.clientY / window.innerHeight) * 2 - 1) * 180);
        setOffset((current) => (current.ra === ra && current.dec === dec ? current : { ra, dec }));
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const rows = [
    ["Alvo", "Sgr A*"],
    ["Ascensão reta", formatRa(RA_SECONDS + offset.ra)],
    ["Declinação", formatDec(DEC_ARCSECONDS + offset.dec)],
    ["Status", "Aberta a novos projetos"],
  ];

  return (
    <dl
      className="mt-16 flex animate-rise-in flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6"
      style={{ animationDelay: "520ms" }}
    >
      {rows.map(([term, value]) => (
        <div key={term}>
          <dt className="hud-label">{term}</dt>
          <dd className="mt-1 text-sm font-medium tabular-nums text-slate-100">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
