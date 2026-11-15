import { Clapperboard, MessagesSquare, Telescope, type LucideIcon } from "lucide-react";

export type Project = {
  id: string;
  name: string;
  kind: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  /** Cor do brilho do card, em "r,g,b". */
  glow: string;
  /** Deixe vazio enquanto o link não existir: o botão aparece como "em breve". */
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "stellaris",
    name: "Stellaris",
    kind: "Web app de astronomia",
    description:
      "Um observatório no navegador. Dados cósmicos organizados em uma interface espacial que transforma números distantes em algo que dá vontade de explorar.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Dados astronômicos"],
    icon: Telescope,
    glow: "56,189,248",
    github: "",
    live: "",
  },
  {
    id: "cinehub",
    name: "CineHub",
    kind: "Streaming e locação de filmes",
    description:
      "Plataforma de streaming e locação com catálogo navegável e fluxo de aluguel direto ao ponto. Construída com Next.js e Tailwind CSS, do layout à última interação.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    icon: Clapperboard,
    glow: "129,140,248",
    github: "",
    live: "",
  },
  {
    id: "capychat",
    name: "CapyChat",
    kind: "Chat em tempo real",
    description:
      "Conversas que chegam no instante em que são enviadas. Arquitetura WebSocket pensada para manter a troca de mensagens fluida, estável e leve.",
    tags: ["WebSocket", "Node.js", "React", "Tempo real"],
    icon: MessagesSquare,
    glow: "192,132,252",
    github: "",
    live: "",
  },
];
