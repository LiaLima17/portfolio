import { Brush, Clapperboard, MessagesSquare, Telescope, type LucideIcon } from "lucide-react";
import type { Localized } from "@/i18n/config";

/** Situação do projeto. O nome de cada uma está no dicionário (projects.status). */
export type ProjectStatus = "concluida" | "em-orbita" | "em-construcao";

/** Cor de cada situação, em "r,g,b". */
export const statusColor: Record<ProjectStatus, string> = {
  concluida: "52,211,153",
  "em-orbita": "56,189,248",
  "em-construcao": "251,191,36",
};

export type Project = {
  id: string;
  name: string;
  kind: Localized;
  description: Localized;
  /** Tecnologias. Use os mesmos nomes das estrelas em src/data/skills.ts para o filtro funcionar. */
  tags: string[];
  icon: LucideIcon;
  status: ProjectStatus;
  /** Verso da carta: o problema que o projeto resolve, em 1 frase. */
  challenge?: Localized;
  /** Verso da carta: 2 ou 3 coisas técnicas que você fez. */
  highlights?: Localized<string[]>;
  /** Cor do brilho do card, em "r,g,b". */
  glow: string;
  /** Print ou capa em /public/projetos (ex.: "/projetos/cinehub.png"). Sem imagem, aparece só o ícone. */
  image?: string;
  /** Deixe vazio enquanto o link não existir: o botão simplesmente não aparece. */
  github?: string;
  live?: string;
  /** Página interna com o case completo, sem o idioma (ex.: "/projetos/stellaris"). */
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "stellaris",
    name: "Stellaris",
    kind: { pt: "App mobile de astronomia", en: "Astronomy mobile app" },
    description: {
      pt: "Um observatório de bolso: foto do dia da NASA, condições de observação, catálogo de astros, notícias do espaço e um céu 3D guiado pelos sensores do celular (beta).",
      en: "A pocket observatory: NASA's picture of the day, observing conditions, a catalog of celestial objects, space news and a 3D sky driven by the phone's sensors (beta).",
    },
    tags: ["React Native", "Expo", "TypeScript", "NativeWind"],
    icon: Telescope,
    status: "em-orbita",
    challenge: {
      pt: "Tornar a astronomia acessível no celular, sem telescópio nem conhecimento prévio.",
      en: "Make astronomy accessible on a phone, with no telescope or prior knowledge.",
    },
    highlights: {
      pt: [
        "Integração com as APIs da NASA (APOD) e Spaceflight News",
        "Céu 3D guiado por giroscópio e bússola (beta)",
        "Navegação com Expo Router e estilização com NativeWind",
      ],
      en: [
        "Integration with NASA (APOD) and Spaceflight News APIs",
        "3D sky driven by gyroscope and compass (beta)",
        "Navigation with Expo Router and styling with NativeWind",
      ],
    },
    glow: "167,139,250",
    image: "",
    github: "",
    live: "",
    caseStudy: "/projetos/stellaris",
  },
  {
    id: "cinehub",
    name: "CineHub",
    kind: { pt: "Streaming e locação de filmes", en: "Movie streaming and rental" },
    description: {
      pt: "Plataforma web de streaming e locação com catálogo navegável, perfis de acesso (visitante, aluno e monitor) e painel administrativo protegido por PIN.",
      en: "Web platform for streaming and renting movies, with a browsable catalog, access profiles (visitor, student and monitor) and a PIN-protected admin panel.",
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    icon: Clapperboard,
    status: "concluida",
    challenge: {
      pt: "Dar a cada tipo de usuário só o que ele pode ver e fazer, sem complicar a navegação.",
      en: "Give each type of user only what they can see and do, without complicating navigation.",
    },
    highlights: {
      pt: [
        "Controle de acesso por perfil de usuário",
        "Fluxo de aluguel direto ao ponto",
        "Painel administrativo protegido por PIN",
      ],
      en: ["Access control by user profile", "Straightforward rental flow", "PIN-protected admin panel"],
    },
    glow: "129,140,248",
    image: "",
    github: "",
    live: "",
  },
  {
    id: "tattooflow",
    name: "TattooFlow",
    kind: { pt: "Micro-SaaS para tatuadores", en: "Micro-SaaS for tattoo artists" },
    description: {
      pt: "Gestão e vitrine no mesmo lugar: painel do estúdio, funil de orçamentos em Kanban e mini-site de portfólio para converter clientes.",
      en: "Management and showcase in one place: studio dashboard, Kanban quote pipeline and a portfolio mini-site to win clients.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    icon: Brush,
    status: "em-construcao",
    glow: "52,211,153",
    image: "",
    github: "",
    live: "",
  },
  {
    id: "capychat",
    name: "CapyChat",
    kind: { pt: "Chat em tempo real", en: "Real-time chat" },
    description: {
      pt: "App de conversas criado no curso técnico com Expo. Está sendo reconstruído do zero como Voxastra, em Next.js com servidor WebSocket próprio.",
      en: "Chat app built during my technical course with Expo. It's being rebuilt from scratch as Voxastra, with Next.js and its own WebSocket server.",
    },
    tags: ["React Native", "Expo"],
    icon: MessagesSquare,
    status: "concluida",
    glow: "192,132,252",
    image: "",
    github: "",
    live: "",
  },
];
