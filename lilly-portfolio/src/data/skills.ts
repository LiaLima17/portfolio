import type { Localized } from "@/i18n/config";

/**
 * Cada área é uma constelação: as tecnologias são as estrelas e `links` são as linhas
 * que ligam uma à outra (pelos índices da lista `stars`).
 * `x` e `y` vão de 0 a 100 (porcentagem dentro do quadro). `size`: 1 pequena, 2 média, 3 grande.
 * O nome da estrela precisa ser igual às tags de src/data/projects.ts para o filtro funcionar.
 */
export type SkillStar = {
  name: string;
  /** Nome exibido quando ele muda com o idioma. Sem label, aparece o `name`. */
  label?: Localized;
  x: number;
  y: number;
  size: 1 | 2 | 3;
};

export type Constellation = {
  id: string;
  name: Localized;
  area: Localized;
  /** Cor da constelação, em "r,g,b". */
  color: string;
  stars: SkillStar[];
  links: [number, number][];
};

export const constellations: Constellation[] = [
  {
    id: "front",
    name: { pt: "Front-end & Mobile", en: "Front-end & Mobile" },
    area: { pt: "o que a pessoa vê e toca", en: "what people see and touch" },
    color: "56,189,248",
    stars: [
      { name: "Next.js", x: 18, y: 20, size: 3 },
      { name: "React", x: 50, y: 12, size: 3 },
      { name: "TypeScript", x: 81, y: 24, size: 2 },
      { name: "Tailwind CSS", x: 30, y: 58, size: 2 },
      { name: "React Native", x: 66, y: 52, size: 2 },
      { name: "Expo", x: 85, y: 78, size: 1 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 4],
      [3, 4],
      [4, 5],
    ],
  },
  {
    id: "back",
    name: { pt: "Back-end", en: "Back-end" },
    area: { pt: "o que sustenta o sistema", en: "what holds the system up" },
    color: "167,139,250",
    stars: [
      { name: "Node.js", x: 16, y: 28, size: 3 },
      { name: "NestJS", x: 44, y: 12, size: 2 },
      { name: "PostgreSQL", x: 76, y: 22, size: 3 },
      { name: "Prisma", x: 58, y: 54, size: 2 },
      { name: "Supabase", x: 84, y: 68, size: 2 },
      { name: "SQL", x: 26, y: 72, size: 1 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [3, 5],
      [0, 5],
    ],
  },
  {
    id: "design",
    name: { pt: "Design", en: "Design" },
    area: { pt: "a forma antes do código", en: "form before code" },
    color: "244,114,182",
    stars: [
      { name: "UI/UX", x: 22, y: 22, size: 3 },
      { name: "Mockups", x: 62, y: 14, size: 2 },
      { name: "Edição", label: { pt: "Edição", en: "Editing" }, x: 80, y: 50, size: 2 },
      {
        name: "Artes para e-sports",
        label: { pt: "Artes para e-sports", en: "E-sports graphics" },
        x: 36,
        y: 68,
        size: 2,
      },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
];
