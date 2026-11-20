/**
 * Dados centrais do site. Edite aqui e tudo se atualiza.
 */
export const site = {
  name: "Lilly",
  badge: "lilly.dev",
  role: "Full-Stack Developer & UI/UX Designer",
  /** Frase direta: o que você entrega. */
  pitch: "Crio sites, sistemas e apps sob medida, do design ao deploy.",
  tagline:
    "Código limpo em órbita estável, interfaces desenhadas para atravessar o infinito digital.",
  description:
    "Portfólio de Lilly — Full-Stack Developer & UI/UX Designer. Desenvolvimento web e mobile, arquitetura de sistemas, design de interfaces e artes para e-sports.",

  instagram: {
    handle: "@Lillyz_dev",
    url: "https://www.instagram.com/Lillyz_dev/",
  },

  /**
   * Outras redes. Deixe vazio enquanto não existir: o link simplesmente não aparece
   * (nada de "em breve" no rodapé).
   */
  socials: {
    github: "",
    linkedin: "",
  },

  /**
   * Destino do formulário de orçamento e do resumo que a Stella monta.
   * - whatsapp: número com DDI e DDD, só dígitos (ex.: "5511999999999").
   *   Se preenchido, o envio abre o WhatsApp com a mensagem pronta.
   * - email: se preenchido (e whatsapp vazio), o envio abre o app de e-mail.
   * - Ambos vazios: a mensagem é copiada e o visitante é levado à DM do Instagram.
   */
  contact: {
    whatsapp: "",
    email: "",
  },
} as const;

/** Seções da página. O `id` é o mesmo usado no `id=""` de cada <section>. */
export const sections = [
  { id: "sobre", label: "Sobre", about: "quem é a Lilly" },
  { id: "skills", label: "Skills", about: "tecnologias e ferramentas" },
  { id: "projetos", label: "Projetos", about: "os projetos em destaque" },
  { id: "esports", label: "E-sports", about: "o trabalho de design para e-sports" },
  { id: "cosmos", label: "Cosmos", about: "foto astronômica do dia da NASA e a fase da Lua de hoje" },
  { id: "contato", label: "Contato", about: "pedido de orçamento e redes" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const navLinks = sections.map(({ id, label }) => ({ href: `#${id}`, label }));
