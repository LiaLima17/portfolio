"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { currentTheme, THEME_CHANGE_EVENT, toggleTheme, type Theme } from "@/lib/theme";

/** Botão que alterna entre o tema escuro (espaço) e o claro (amanhecer). */
export default function ThemeToggle() {
  const { t } = useI18n();
  // Começa vazio: no servidor não dá para saber o tema salvo no navegador.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    // Fica sincronizado mesmo quando o tema muda por outro lugar (ex.: navegação rápida Ctrl+K).
    const onChange = (event: Event) => setTheme((event as CustomEvent<Theme>).detail);
    window.addEventListener(THEME_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  }, []);

  // O novo tema "se abre" a partir do centro do botão.
  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  const label = theme === "light" ? t.theme.toDark : t.theme.toLight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"
    >
      {/* Antes de saber o tema, mostra um espaço vazio do mesmo tamanho (evita "pulo"). */}
      {theme === null ? (
        <span className="h-[18px] w-[18px]" />
      ) : theme === "light" ? (
        <Moon aria-hidden="true" className="h-[18px] w-[18px]" />
      ) : (
        <Sun aria-hidden="true" className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
