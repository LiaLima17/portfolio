/**
 * Canal de comunicação entre a interface e o fundo espacial (SpaceBackground).
 * Os componentes disparam eventos; o canvas escuta e reage.
 */

export const nebulaThemes = ["azul", "rosa", "verde"] as const;
export type NebulaTheme = (typeof nebulaThemes)[number];

export const THEME_EVENT = "space:theme";
export const HYPERSPACE_EVENT = "space:hyperspace";
const THEME_KEY = "nebula-theme";

export function readTheme(): NebulaTheme {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (nebulaThemes.includes(saved as NebulaTheme)) return saved as NebulaTheme;
  } catch {
    /* navegador sem acesso ao armazenamento: segue com o padrão */
  }
  return "azul";
}

export function setTheme(theme: NebulaTheme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* sem armazenamento, o tema vale só para esta visita */
  }
  window.dispatchEvent(new CustomEvent<NebulaTheme>(THEME_EVENT, { detail: theme }));
}

export function jumpToHyperspace() {
  window.dispatchEvent(new Event(HYPERSPACE_EVENT));
}
