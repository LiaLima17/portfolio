/**
 * Dados centrais do site. Edite aqui e tudo se atualiza.
 * Só entram links confirmados pela Lia Lima.
 */
export const site = {
  name: "Lia Lima",
  badge: "lia.lima",
  role: "Dev full-stack, designer e social media",
  pitch: "Eu crio marcas que a torcida reconhece.",
  tagline:
    "Sites, identidade e conteúdo para marcas e orgs de e-sports, do primeiro pixel à torcida.",
  description:
    "Portfólio de Lia Lima, de Itapeva/SP: dev full-stack, designer e social media. Design desde 2020, desenvolvimento desde 2024 e social media desde 2025.",

  instagram: {
    handle: "@lillyz_dev",
    url: "https://www.instagram.com/lillyz_dev/",
  },

  socials: {
    github: "https://github.com/LiaLima17",
    gitlabPortfolio: "https://gitlab.com/lia.lima/site-portifolio",
    portfolio: "https://lillyggz.vercel.app",
  },

  contact: {
    whatsapp: "",
    email: "",
  },
} as const;

/** Páginas do site. Cada tópico tem rota própria. */
export const pages = [
  { href: "/", label: "Início", about: "apresentação pessoal da Lia Lima" },
  { href: "/sobre-mim", label: "Sobre mim", about: "redes sociais, hobbies, gostos e música" },
  { href: "/dev", label: "Dev", about: "projetos feitos em casa e em sala de aula" },
  { href: "/design", label: "Design", about: "posts, identidade, banners, kits e artes" },
  { href: "/social-media", label: "Social Media", about: "experiências, caso conceito e planos" },
  { href: "/servicos", label: "Serviços/Preços", about: "todos os serviços e valores para orçamento" },
] as const;

export const navLinks = pages;


