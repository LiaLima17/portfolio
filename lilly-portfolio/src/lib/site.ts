/**
 * Dados centrais do site que não mudam com o idioma. Edite aqui e tudo se atualiza.
 * Textos traduzidos ficam em src/i18n/dictionaries.ts.
 */
export const site = {
  name: "Lia Lima",
  badge: "lilly.dev",
  /** Endereço público do site (usado em links de compartilhamento e no sitemap). */
  url: "https://lillyggz.vercel.app",

  /** Coloque o PDF em /public e escreva o caminho (ex.: "/curriculo.pdf"). Vazio = botão não aparece. */
  resume: "",

  instagram: {
    handle: "@lillyz_dev",
    url: "https://www.instagram.com/lillyz_dev/",
  },

  /** Vazio = o link não aparece no site. */
  socials: {
    github: "https://github.com/LiaLima17",
    linkedin: "https://www.linkedin.com/in/lia-lima-21aa74351",
  },

  /**
   * Contato.
   * - whatsapp: número com DDI e DDD, só dígitos (ex.: "5511999999999").
   * - email: aparece no contato e é usado se o whatsapp estiver vazio.
   */
  contact: {
    whatsapp: "5515998321088",
    /** Como o número aparece escrito no site. */
    whatsappDisplay: "+55 15 99832-1088",
    email: "lialimaa26@gmail.com",
  },
} as const;

/**
 * Seções da página inicial, na ordem em que aparecem no menu.
 * O `id` é o mesmo do `id=""` de cada <section> e não muda com o idioma.
 * `navKey` aponta para o nome no dicionário (nav.*).
 */
export const sections = [
  { id: "sobre", navKey: "about", about: "quem é a Lia" },
  { id: "projetos", navKey: "projects", about: "os projetos em destaque" },
  { id: "skills", navKey: "skills", about: "tecnologias e ferramentas" },
  { id: "experiencia", navKey: "experience", about: "experiência profissional e formação" },
  { id: "contato", navKey: "contact", about: "contato para vagas: e-mail, LinkedIn, GitHub e currículo" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** Outras páginas do site, que a Stella e a navegação rápida conhecem. */
export const pages = [
  { id: "stellaris", path: "/projetos/stellaris", about: "case completo do app Stellaris" },
  { id: "freela", path: "/freela", about: "serviços de freela e pedido de orçamento" },
] as const;

export type PageId = (typeof pages)[number]["id"];

/** Link do WhatsApp com uma mensagem já escrita. */
export function whatsappLink(text: string) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
