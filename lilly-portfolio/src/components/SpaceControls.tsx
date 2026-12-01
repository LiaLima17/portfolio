"use client";

import { Eye, EyeOff, Palette } from "lucide-react";
import { useEffect, useState } from "react";
import { fmt } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { nebulaThemes, readTheme, setTheme, type NebulaTheme } from "@/lib/space-events";

const swatch: Record<NebulaTheme, string> = {
  azul: "#60a5fa",
  rosa: "#f472b6",
  verde: "#34d399",
};

const buttonClass =
  "flex h-11 items-center justify-center gap-2 rounded-full border border-line/10 bg-surface/80 text-muted transition duration-300 hover:border-line/25 hover:text-fg";

/**
 * Controles do céu (só no tema escuro), no canto inferior esquerdo:
 * - modo observatório: esconde o conteúdo e deixa só o fundo animado;
 * - cor da nebulosa: alterna as cores do fundo.
 */
export default function SpaceControls() {
  const { t } = useI18n();
  const [observatory, setObservatory] = useState(false);
  const [nebula, setNebula] = useState<NebulaTheme>("azul");

  useEffect(() => setNebula(readTheme()), []);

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

  const nextNebula = () => {
    const next = nebulaThemes[(nebulaThemes.indexOf(nebula) + 1) % nebulaThemes.length];
    setNebula(next);
    setTheme(next);
  };

  const nebulaLabel = fmt(t.space.nebula, { name: t.space.nebulas[nebula] });

  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 sm:bottom-6 sm:left-6">
      <button
        type="button"
        onClick={() => setObservatory((current) => !current)}
        aria-pressed={observatory}
        title={observatory ? t.space.observatoryOff : t.space.observatoryOn}
        className={`${buttonClass} ${observatory ? "px-4" : "w-11"}`}
      >
        {observatory ? (
          <>
            <EyeOff aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="text-sm font-medium">{t.space.observatoryOff}</span>
          </>
        ) : (
          <>
            <Eye aria-hidden="true" className="h-[18px] w-[18px]" />
            <span className="sr-only">{t.space.observatoryOn}</span>
          </>
        )}
      </button>

      <button type="button" onClick={nextNebula} title={nebulaLabel} className={`${buttonClass} px-3.5`}>
        <Palette aria-hidden="true" className="h-[18px] w-[18px]" />
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: swatch[nebula], boxShadow: `0 0 10px ${swatch[nebula]}` }}
        />
        <span className="sr-only">{nebulaLabel}</span>
      </button>
    </div>
  );
}
