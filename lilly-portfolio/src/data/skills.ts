/**
 * Cada área é uma constelação: as tecnologias são as estrelas e `links` são as linhas
 * que ligam uma à outra (pelos índices da lista `stars`).
 * `x` e `y` vão de 0 a 100 (porcentagem dentro do quadro). `size`: 1 pequena, 2 média, 3 grande.
 */
export type SkillStar = { name: string; x: number; y: number; size: 1 | 2 | 3 };

export type Constellation = {
  id: string;
  name: string;
  area: string;
  /** Cor da constelação, em "r,g,b". */
  color: string;
  stars: SkillStar[];
  links: [number, number][];
};

export const constellations: Constellation[] = [
  {
    id: "front",
    name: "Front-end & Mobile",
    area: "o que a pessoa vê e toca",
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
    name: "Back-end",
    area: "o que sustenta o sistema",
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
    name: "Design",
    area: "a forma antes do código",
    color: "244,114,182",
    stars: [
      { name: "UI/UX", x: 22, y: 22, size: 3 },
      { name: "Mockups", x: 62, y: 14, size: 2 },
      { name: "Edição", x: 80, y: 50, size: 2 },
      { name: "Artes para e-sports", x: 36, y: 68, size: 2 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
];
