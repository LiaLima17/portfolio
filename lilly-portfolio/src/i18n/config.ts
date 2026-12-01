/**
 * Idiomas do site. A URL sempre começa com o idioma: /pt/... ou /en/...
 */
export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

/** Valor do atributo lang do <html> para cada idioma. */
export const htmlLang: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};

/** Texto com uma versão para cada idioma. */
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Troca o idioma no começo de um caminho: /pt/freela -> /en/freela */
export function swapLocale(pathname: string, next: Locale) {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts[1] = next;
  else parts.splice(1, 0, next);
  return parts.join("/") || `/${next}`;
}

/** Preenche {chaves} de um texto: fmt("em {n} dias", { n: 3 }) -> "em 3 dias" */
export function fmt(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
