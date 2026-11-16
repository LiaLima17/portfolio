"use client";

import { Eye, EyeOff, Palette } from "lucide-react";
import { useEffect, useState } from "react";
import { nebulaThemes, readTheme, setTheme, type NebulaTheme } from "@/lib/space-events";

const themeInfo: Record<NebulaTheme, { label: string; color: string }> = {
  azul: { label: "Nebulosa azul", color: "#60a5fa" },
  rosa: { label: "Nebulosa rosa", color: "#f472b6" },
  verde: { label: "Nebulosa verde", color: "#34d399" },
};

const buttonClass =
  "flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-[#0a0a18]/70 text-slate-200 backdrop-blur-md transition duration-300 hover:border-white/25 hover:text-white";

/**
 * Controles do céu, no canto inferior esquerdo:
 * - modo observatório: esconde o conteúdo e deixa só o fundo animado;
 * - tema da nebulosa: alterna as cores do fundo.
 */
export default function SpaceControls() {
  const [observatory, setObservatory] = useState(false);
  const [theme, setCurrentTheme] = useState<NebulaTheme>("azul");

  useEffect(() => setCurrentTheme(readTheme()), []);

  // O CSS (globals.css) esconde o conteúdo enquanto <html> tiver data-observatory.
  useEffect(() => {
    const root = document.documentElement;
    if (!observatory) {
      delete root.dataset.observatory;
      return;
    }
    root.dataset.observatory = "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setObservatory(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      delete root.dataset.observatory;
      window.removeEventListener("keydown", onKey);
    };
  }, [observatory]);

  const nextTheme = () => {
    const next = nebulaThemes[(nebulaThemes.indexOf(theme) + 1) % nebulaThemes.length];
    setCurrentTheme(next);
    setTheme(next);
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 sm:bottom-6 sm:left-6">
      <button
        type="button"
        onClick={() => setObservatory((current) => !current)}
        aria-pressed={observatory}
        title={observatory ? "Voltar ao site" : "Modo observatório: ver só o céu"}
        className={`${buttonClass} ${observatory ? "px-4" : "w-11"}`}
      >
        {observatory ? (
          <>
            <EyeOff aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="text-sm font-medium">Voltar ao site</span>
          </>
        ) : (
          <>
            <Eye aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="sr-only">Modo observatório: ver só o céu</span>
          </>
        )}
      </button>

      <button type="button" onClick={nextTheme} title={`Trocar tema (${themeInfo[theme].label})`} className={`${buttonClass} px-3.5`}>
        <Palette aria-hidden="true" className="h-[18px] w-[18px]" />
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: themeInfo[theme].color, boxShadow: `0 0 10px ${themeInfo[theme].color}` }}
        />
        <span className="sr-only">Trocar tema do céu. Atual: {themeInfo[theme].label}</span>
      </button>
    </div>
  );
}
