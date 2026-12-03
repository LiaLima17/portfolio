"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

type Phase = "idle" | "in" | "hover" | "out";

const STORAGE_KEY = "ufo-seen";
const HOVER_MS = 3500; // quanto tempo a nave fica parada falando

/**
 * Easter egg: uma vez por visita, a nave do alien chega, para no canto,
 * pisca as luzes, diz "olá" e vai embora para cima.
 * Clicar na nave faz ela ir embora na hora.
 * Não aparece para quem pediu menos movimento no sistema.
 */
export default function UfoFlyby() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>("idle");

  // Espera um tempo aleatório e faz a nave chegar.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Sem armazenamento: a nave pode aparecer, só não fica lembrada.
    }

    const delay = 20_000 + Math.random() * 25_000; // entre 20 e 45 segundos
    const timer = window.setTimeout(() => {
      setPhase("in");
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignora: só não fica salvo.
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, []);

  // Parada: depois de alguns segundos falando, a nave vai embora.
  useEffect(() => {
    if (phase !== "hover") return;
    const timer = window.setTimeout(() => setPhase("out"), HOVER_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "idle") return null;

  // Quando a animação de chegada termina, a nave para; quando a de saída termina, some.
  function handleAnimationEnd() {
    if (phase === "in") setPhase("hover");
    if (phase === "out") setPhase("idle");
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed right-4 top-[14%] z-40 sm:right-[8%]">
      <div className={`relative ufo-${phase}`} onAnimationEnd={handleAnimationEnd}>
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setPhase("out")}
          className="pointer-events-auto block w-32 cursor-pointer sm:w-40"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ufo.svg" alt="" draggable={false} className="h-auto w-full select-none" />
        </button>

        {phase === "hover" && (
          <p className="ufo-bubble absolute -left-6 top-full mt-1 whitespace-nowrap rounded-2xl border border-line/10 bg-surface px-3 py-1.5 text-sm font-medium text-fg shadow-lg">
            {t.ufo.hello}
          </p>
        )}
      </div>
    </div>
  );
}
