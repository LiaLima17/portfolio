/**
 * Conteúdo das páginas internas.
 * Status e rótulos são honestos: prévia é prévia, conceito é conceito.
 */

export type DevProject = {
  name: string;
  kind: string;
  status: string;
  category: "casa" | "previas";
  description: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
};

export const devProjects: DevProject[] = [
  {
    name: "Portfólio Lia Lima",
    kind: "Site pessoal",
    status: "No ar",
    category: "casa",
    description:
      "Este site: home tipográfica clean, paleta roxa própria, Cormorant nos títulos e cada tópico em página própria.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://lillyggz.vercel.app",
    linkLabel: "Ver no ar",
  },
  {
    name: "7Rex",
    kind: "Site e loja de org de e-sports",
    status: "No ar",
    category: "casa",
    description:
      "Site institucional e loja de camisa para org de e-sports, com páginas de jogador, vitrine, carrinho e contato. Identidade preto e dourado da org.",
    tags: ["Next.js", "JavaScript", "Loja", "UI/UX"],
    link: "https://7rex-team.vercel.app",
    linkLabel: "Ver no ar",
  },
  {
    name: "TattooFlow",
    kind: "Micro-SaaS para tatuadores",
    status: "Em construção",
    category: "casa",
    description:
      "Gestão e vitrine no mesmo lugar: painel do estúdio, funil de orçamentos e mini-site de portfólio para converter clientes.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "CineHub",
    kind: "Streaming e locação de filmes",
    status: "Projeto de estudo",
    category: "casa",
    description:
      "Plataforma de streaming e locação com catálogo navegável e fluxo de aluguel direto ao ponto.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    name: "CapyChat",
    kind: "Chat em tempo real",
    status: "Projeto de estudo",
    category: "casa",
    description:
      "Conversas que chegam no instante em que são enviadas, com arquitetura WebSocket leve e estável.",
    tags: ["WebSocket", "Node.js", "React"],
  },
  {
    name: "JM Materiais de Construção",
    kind: "Prévia de site vitrine",
    status: "Prévia",
    category: "previas",
    description:
      "Prévia de site para loja de materiais de construção em Itapeva/SP, com unidades, catálogo e chamada para o WhatsApp.",
    tags: ["Next.js", "JavaScript", "Vitrine"],
  },
  {
    name: "Clínica Áurea",
    kind: "Prévia de site institucional",
    status: "Prévia",
    category: "previas",
    description:
      "Prévia de site para clínica odontológica em Itapeva/SP, com serviços, equipe e agendamento pelo WhatsApp.",
    tags: ["Next.js", "JavaScript", "Institucional"],
  },
  {
    name: "Space Shop Itapeva",
    kind: "Prévia de vitrine",
    status: "Prévia",
    category: "previas",
    description:
      "Prévia de vitrine para loja geral em Itapeva/SP, com produtos em destaque e pedido pelo WhatsApp.",
    tags: ["Next.js", "JavaScript", "Vitrine"],
  },
  {
    name: "Beautique Estética & Hair",
    kind: "Prévia de site institucional",
    status: "Prévia",
    category: "previas",
    description:
      "Prévia de site para salão de estética em Itapeva/SP, com serviços, dia da noiva e contato direto.",
    tags: ["Next.js", "JavaScript", "Institucional"],
  },
  {
    name: "Influence Rage",
    kind: "Projeto de site",
    status: "Em andamento",
    category: "previas",
    description: "Site em roxo e amarelo sobre preto, com identidade forte e presença de marca.",
    tags: ["Next.js", "JavaScript", "Identidade"],
  },
  {
    name: "Cerejeira Odontologia Humanizada",
    kind: "Prévia de site institucional",
    status: "Prévia",
    category: "previas",
    description:
      "Prévia em rosa cerejeira, bege e filetes dourados para clínica odontológica humanizada.",
    tags: ["Next.js", "JavaScript", "Institucional"],
  },
  {
    name: "Ótica Perfil",
    kind: "Prévia local",
    status: "Conceito",
    category: "previas",
    description:
      "Prévia montada localmente para ótica em Itapeva/SP. Ainda não publicada: entra aqui como estudo de vitrine.",
    tags: ["Next.js", "JavaScript", "Vitrine"],
  },
];

export const designCategories = [
  {
    title: "Posts e carrosséis",
    text: "Feed com identidade reconhecível: post, carrossel e capa pensados como sistema, não como arte solta.",
    items: ["Post 1080x1350", "Carrossel", "Capa de destaque", "Stories"],
  },
  {
    title: "Identidade visual e logo",
    text: "Marca, paleta, tipografia e aplicações para a pessoa reconhecer em um segundo de rolagem.",
    items: ["Logo", "Identidade completa", "Paleta e fontes", "Manual rápido"],
  },
  {
    title: "Banners e capas",
    text: "Banner para perfil, capa de Reels e thumbnail com leitura rápida e hierarquia clara.",
    items: ["Banner", "Capa de Reels", "Thumbnail", "Capa de vídeo"],
  },
  {
    title: "Kit Twitch e YouTube",
    text: "Overlay, painéis, banner, thumbnail e telas no estilo do canal, sem poluir a live.",
    items: ["Kit Twitch", "Kit YouTube", "Overlay e painéis", "Telas de espera"],
  },
  {
    title: "Roblox: roupa e GFX",
    text: "Roupinha, conjunto e GFX com personagem e identidade própria para o avatar.",
    items: ["Peça de roupa", "Conjunto", "GFX", "Kit de avatar"],
  },
  {
    title: "Estampa de camisa",
    text: "Arte preparada para impressão, com contorno, fundo e tamanho pensados para a tela.",
    items: ["Estampa", "Mockup", "Arquivo de impressão", "Variações de cor"],
  },
  {
    title: "Media kit e PDFs",
    text: "Media kit, apresentação, proposta e catálogo em PDF com cara de marca grande.",
    items: ["Media kit PDF", "Apresentação", "Proposta comercial", "Catálogo PDF"],
  },
  {
    title: "Figurinhas, emotes e artes",
    text: "Pack de figurinhas com fundo transparente, emotes e arte digital sob encomenda.",
    items: ["Figurinhas", "Emotes", "Arte digital", "Personagem"],
  },
  {
    title: "E-sports: jersey e anúncio",
    text: "Jersey, anúncio de line e de jogador, matchday e arte de cobertura para org.",
    items: ["Jersey", "Anúncio de line", "Anúncio de jogador", "Matchday"],
  },
] as const;

export const designGallery = [
  {
    src: "/social/vespera/01-manifesto.jpg",
    title: "Manifesto Véspera",
    label: "Projeto conceito · post",
  },
  {
    src: "/social/vespera/03-matchday.jpg",
    title: "Matchday Véspera",
    label: "Projeto conceito · cobertura",
  },
  {
    src: "/design/estampa-leao.jpg",
    title: "Estampa de leão",
    label: "Estampa de camisa · prévia",
  },
  {
    src: "/design/capa-reels.jpg",
    title: "Capa de Reels dark",
    label: "Capa vertical · arte própria",
  },
  {
    src: "/design/tabela-design.jpg",
    title: "Tabela de serviços",
    label: "Stories · identidade própria",
  },
  {
    src: "/design/estampa-aparecida.jpg",
    title: "Estampa Nossa Senhora Aparecida",
    label: "Estampa de camisa · prévia",
  },
] as const;

export const socialPlans = [
  {
    name: "Kit perfil Instagram",
    price: "R$ 350",
    unit: "pagamento único",
    objective: "Deixar o perfil pronto para ser entendido em segundos.",
    includes: ["Bio e destaques", "Foto e capas", "Direção visual do feed", "Chamada para contato"],
  },
  {
    name: "Auditoria de perfil",
    price: "R$ 250",
    unit: "pagamento único",
    objective: "Descobrir o que trava o perfil antes de gastar com conteúdo.",
    includes: ["Leitura do perfil", "Pontos fortes e gargalos", "Prioridades de correção", "Rota de 30 dias"],
  },
  {
    name: "Calendário de 30 dias",
    price: "R$ 600",
    unit: "pagamento único",
    objective: "Sair do post solto e entrar em constância com função em cada conteúdo.",
    includes: ["Pilares de conteúdo", "30 dias de pautas", "Formatos por rede", "Ideias de vídeo curto"],
  },
  {
    name: "Gestão essencial",
    price: "a partir de R$ 2.000",
    unit: "por mês · 8 conteúdos",
    objective: "Constância e identidade reconhecível sem pesar no orçamento.",
    includes: ["8 conteúdos no mês", "Arte e legenda", "Calendário mensal", "Leitura simples de resultado"],
  },
  {
    name: "Gestão completa",
    price: "a partir de R$ 2.800",
    unit: "por mês · 12 conteúdos",
    objective: "Presença completa: conteúdo, comunidade e captação trabalhando juntas.",
    includes: [
      "12 conteúdos no mês",
      "Arte, legenda e roteiro",
      "Matchday e bastidores",
      "Comunidade e ajuste mensal",
    ],
  },
] as const;

export type PriceItem = { name: string; price: string; note?: string };
export type PriceGroup = { id: string; title: string; intro: string; items: PriceItem[] };

export const priceGroups: PriceGroup[] = [
  {
    id: "dev",
    title: "Dev",
    intro: "Sites e páginas com identidade própria, vitrine e chamada direta para o contato.",
    items: [
      { name: "Site completo com vitrine e WhatsApp", price: "a partir de R$ 2.500" },
      { name: "Landing page", price: "a partir de R$ 1.200" },
      { name: "Portfólio", price: "a partir de R$ 1.500" },
      { name: "Catálogo ou cardápio digital", price: "a partir de R$ 1.800" },
      { name: "Loja ou vitrine sob escopo", price: "a partir de R$ 2.500" },
      { name: "Página link na bio", price: "R$ 500" },
      { name: "Manutenção de site", price: "a partir de R$ 250/mês" },
    ],
  },
  {
    id: "design",
    title: "Design",
    intro: "Arte com hierarquia, leitura rápida e a cara da marca em cada formato.",
    items: [
      { name: "Post", price: "R$ 60" },
      { name: "Carrossel até 5 telas", price: "R$ 120" },
      { name: "Pacote com 10 posts", price: "R$ 450" },
      { name: "Capa de Reels ou thumbnail", price: "R$ 50" },
      { name: "Banner", price: "a partir de R$ 80" },
      { name: "Logo", price: "a partir de R$ 450" },
      { name: "Identidade visual completa", price: "a partir de R$ 900" },
      { name: "Estampa de camisa", price: "a partir de R$ 150" },
      { name: "Media kit em PDF", price: "a partir de R$ 600" },
      { name: "Apresentação ou proposta em PDF", price: "a partir de R$ 500" },
      { name: "Tabela ou catálogo em PDF", price: "a partir de R$ 300" },
      { name: "Pack com 10 templates", price: "R$ 350" },
    ],
  },
  {
    id: "social",
    title: "Social Media",
    intro: "Estratégia, calendário, arte, legenda e comunidade pensados como um sistema só.",
    items: [
      { name: "Kit perfil Instagram", price: "R$ 350" },
      { name: "Auditoria de perfil", price: "R$ 250" },
      { name: "Calendário de conteúdo de 30 dias", price: "R$ 600" },
      { name: "Gestão essencial · 8 conteúdos", price: "a partir de R$ 2.000/mês" },
      { name: "Gestão completa · 12 conteúdos", price: "a partir de R$ 2.800/mês" },
    ],
  },
  {
    id: "games",
    title: "Games e criadores",
    intro: "Roblox, Twitch, YouTube e e-sports com identidade que a torcida reconhece.",
    items: [
      { name: "Roupinha de Roblox · peça", price: "a partir de R$ 70" },
      { name: "Roupinha de Roblox · conjunto", price: "a partir de R$ 120" },
      { name: "GFX kit", price: "R$ 250" },
      { name: "Kit Twitch", price: "R$ 400" },
      { name: "Kit YouTube", price: "a partir de R$ 400" },
      { name: "Anúncio de line ou jogador", price: "R$ 120" },
      { name: "Jersey", price: "a partir de R$ 300" },
      { name: "Personagem ou mascote", price: "a partir de R$ 400" },
      { name: "Personagem com emoções", price: "a partir de R$ 700" },
      { name: "Figurinhas · pack com 10", price: "R$ 180" },
      { name: "Emotes · pack com 6", price: "R$ 180" },
    ],
  },
  {
    id: "combo",
    title: "Combo",
    intro: "Para lançar ou relançar a marca sem montar tudo em pedaços.",
    items: [
      {
        name: "Combo lançamento: site + identidade + 10 posts",
        price: "a partir de R$ 3.400",
        note: "Escopo fechado em conversa, conforme o tamanho do site e da identidade.",
      },
    ],
  },
];

export const priceTerms = [
  "50% para começar e 50% na entrega.",
  "Planos mensais pagos no início do mês.",
  "2 rodadas de ajuste incluídas em cada entrega.",
  "Urgência: acréscimo de 30% sobre o valor.",
  "Valor final fechado em conversa, conforme escopo.",
] as const;
