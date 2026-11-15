/**
 * Dados centrais do site. Edite aqui e tudo se atualiza.
 */
export const site = {
  name: "Lilly",
  badge: "lilly.dev",
  role: "Full-Stack Developer & UI/UX Designer",
  tagline:
    "Código limpo em órbita estável, interfaces desenhadas para atravessar o infinito digital.",
  description:
    "Portfólio de Lilly — Full-Stack Developer & UI/UX Designer. Desenvolvimento web moderno, arquitetura de sistemas e design de interfaces.",

  instagram: {
    handle: "@Lilly_ggz",
    url: "https://www.instagram.com/Lilly_ggz/",
  },

  /**
   * Destino do formulário de orçamento.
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

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
] as const;
