"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { swapLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

/** Salva o idioma escolhido por 1 ano, para o middleware lembrar na próxima visita. */
export function rememberLocale(locale: string) {
  document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Botão PT/EN: leva para a mesma página no outro idioma. */
export default function LanguageToggle() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const next = locale === "pt" ? "en" : "pt";

  return (
    <Link
      href={swapLocale(pathname, next)}
      hrefLang={next === "pt" ? "pt-BR" : "en"}
      onClick={() => rememberLocale(next)}
      aria-label={t.language.switch}
      title={t.language.switch}
      className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold tracking-wider"
    >
      {t.language.other}
    </Link>
  );
}
