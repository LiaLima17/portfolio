import { Brush, Clapperboard, MessagesSquare, Telescope, type LucideIcon } from "lucide-react";

/** Situação da missão. Troque à vontade conforme o projeto avança. */
export type ProjectStatus = "concluida" | "em-orbita" | "em-construcao";

export const statusInfo: Record<ProjectStatus, { label: string; color: string }> = {
  concluida: { label: "Missão concluída", color: "52,211,153" },
  "em-orbita": { label: "Em órbita", color: "56,189,248" },
  "em-construcao": { label: "Em construção", color: "251,191,36" },
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  status: ProjectStatus;
    /** Verso da carta: o problema que o projeto resolve, em 1 frase. */
  challenge?: string;
  /** Verso da carta: 2 ou 3 coisas técnicas que você fez. */
  highlights?: string[];
  /** Cor do brilho do card, em "r,g,b". */
  glow: string;
  /**
   * Print ou capa do projeto. Coloque o arquivo em /public/projetos e escreva o caminho
   * aqui (ex.: "/projetos/stellaris.png"). Sem imagem, o card aparece só com o ícone.
   */
  image?: string;
  /** Deixe vazio enquanto o link não existir: o botão simplesmente não aparece. */
  github?: string;
  live?: string;
  /** Página interna com o case completo (vídeo, telas, história). */
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "stellaris",
    name: "Stellaris",
    kind: "App mobile de astronomia",
    description:
      "Um observatório de bolso. Foto do dia da NASA, céu 3D com sensores, constelações e notícias do espaço, com a Stella como guia.",
    tags: ["React Native", "Expo", "TypeScript", "NativeWind"],
    icon: Telescope,
    status: "em-orbita",
        challenge: "Tornar a astronomia acessível no celular, sem precisar de telescópio nem conhecimento prévio.",
    highlights: [
      "Integração com a API da NASA para a foto astronômica do dia",
      "Mapa do céu que responde aos sensores do aparelho",
      "Navegação com Expo Router e estilização com NativeWind",
    ],
    glow: "56,189,248",
    image: "",
    github: "",
    live: "",
    caseStudy: "/projetos/stellaris",
  },
  {
    id: "tattooflow",
    name: "TattooFlow",
    kind: "Micro-SaaS para tatuadores",
    description:
      "Gestão e vitrine no mesmo lugar: painel do estúdio, funil de orçamentos em Kanban e mini-site de portfólio para converter clientes.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "SaaS"],
    icon: Brush,
    status: "em-construcao",
    glow: "52,211,153",
    image: "",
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
    status: "concluida",
    glow: "129,140,248",
    image: "",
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
    status: "concluida",
    glow: "192,132,252",
    image: "",
    github: "",
    live: "",
  },
];