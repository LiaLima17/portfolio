/**
 * Dados centrais do site. Edite aqui e tudo se atualiza.
 */
export const site = {
  name: "Lia Lima",
  badge: "lilly.dev",
  role: "Desenvolvedora Full-Stack · UI/UX",
  /** Frase direta: o que você faz e com quê. */
  pitch:
    "Desenvolvo sites e aplicações web e mobile com React, Next.js, NestJS e PostgreSQL, do design ao deploy.",
  tagline:
    "Código limpo em órbita estável, interfaces desenhadas para atravessar o infinito digital.",
  description:
    "Portfólio de Lia Lima, desenvolvedora full-stack e designer de interfaces. React, Next.js, TypeScript, NestJS e PostgreSQL.",

  /** Coloque o PDF em /public e escreva o caminho (ex.: "/curriculo.pdf"). Vazio = botão não aparece. */
  resume: "",

  instagram: {
    handle: "@Lillyz_dev",
    url: "https://www.instagram.com/Lillyz_dev/",
  },

  /** Vazio = o link não aparece no site. */
  socials: {
    github: "https://github.com/LiaLima17",
    linkedin: "https://www.linkedin.com/in/lia-lima-21aa74351",
  },

  /**
   * Destino do formulário de orçamento e do resumo que a Stella monta.
   * - whatsapp: número com DDI e DDD, só dígitos (ex.: "5511999999999").
   * - email: usado se o whatsapp estiver vazio.
   */
  contact: {
    whatsapp: "(15) 998321088",
    email: "limalia579@gmail.com",
  },
} as const;

/** Seções da página. O `id` é o mesmo usado no `id=""` de cada <section>. */
export const sections = [
  { id: "sobre", label: "Sobre", about: "quem é a Lia" },
  { id: "skills", label: "Tecnologias", about: "tecnologias e ferramentas" },
  { id: "projetos", label: "Projetos", about: "os projetos em destaque" },
  { id: "esports", label: "E-sports", about: "o trabalho de design para e-sports" },
  { id: "cosmos", label: "Cosmos", about: "foto astronômica do dia da NASA e a fase da Lua de hoje" },
  { id: "contato", label: "Contato", about: "contato e redes" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const navLinks = sections.map(({ id, label }) => ({ href: `#${id}`, label }));