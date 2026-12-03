import type { Locale } from "./config";

/**
 * Todos os textos fixos da interface, em português e inglês.
 * Para mudar um texto, edite aqui. O inglês precisa ter exatamente as mesmas chaves.
 * {chaves} entre chaves são preenchidas pelo código (veja fmt em config.ts).
 */
const pt = {
  meta: {
    title: "Lia Lima — Desenvolvedora Full-Stack · UI/UX",
    description:
      "Portfólio de Lia Lima, desenvolvedora full-stack e designer de interfaces. React, Next.js, TypeScript, NestJS e PostgreSQL.",
  },
  role: "Desenvolvedora Full-Stack · UI/UX",
  pitch: "Desenvolvo sites e aplicações web e mobile com React, Next.js, NestJS e PostgreSQL, do design ao deploy.",

  nav: {
    about: "Sobre",
    projects: "Projetos",
    skills: "Tecnologias",
    experience: "Experiência",
    contact: "Contato",
    freela: "Freelas",
  },
  a11y: {
    mainNav: "Navegação principal",
    backHome: "voltar ao início",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    close: "Fechar",
    skipToContent: "Pular para o conteúdo",
  },
  theme: {
    toLight: "Ativar tema claro",
    toDark: "Ativar tema escuro",
  },
  language: {
    other: "EN",
    switch: "Switch to English",
  },

  intro: {
    skip: "Pular",
  },

  ufo: {
    hello: "Olá, terráqueo! 👋",
  },

  hero: {
    kicker: "// portfólio · 2026",
    available: "Disponível para vagas júnior · presencial, híbrido ou remoto",
    ctaProjects: "Ver projetos",
    resume: "Currículo",
    telescope: "// galáxia espiral simulada em canvas · mova o mouse",
  },

  about: {
    kicker: "quem sou",
    title: "Sobre mim",
    lead: "Sou a Lia, desenvolvedora full-stack e designer de interfaces.",
    paragraphs: [
      "Desde 2025 desenvolvo sites, lojas virtuais e aplicativos como freelancer, cuidando do projeto inteiro: do mockup ao deploy.",
      "Também atuo como designer em times de e-sports, criando identidades visuais, uniformes e artes de campeonatos. Por isso trato código e design como a mesma disciplina.",
      "Concluo o Técnico em Desenvolvimento de Sistemas na Etec em dezembro de 2026 e começo a graduação em Análise e Desenvolvimento de Sistemas em 2027.",
    ],
    focus: [
      { title: "Front-end", text: "React, Next.js e React Native, com interfaces rápidas e acessíveis." },
      { title: "Back-end", text: "APIs com Node.js e NestJS, dados com PostgreSQL e Prisma." },
      { title: "UI/UX", text: "Do mockup à tela final, sem perder a identidade da marca." },
      { title: "Astronomia", text: "O hiperfoco fora do código, e a origem deste universo visual." },
    ],
  },

  projects: {
    kicker: "missões",
    title: "Projetos",
    details: "Ver detalhes",
    case: "Ver case",
    back: "Voltar",
    challenge: "Desafio",
    did: "O que eu fiz",
    live: "Ao vivo",
    code: "Código",
    tech: "Tecnologias",
    filtering: "Projetos com {skill}",
    noMatch: "Nenhum projeto em destaque usa {skill} ainda.",
    clear: "Ver todos",
    status: {
      concluida: "Concluído",
      "em-orbita": "Em evolução",
      "em-construcao": "Em construção",
    },
  },

  skills: {
    kicker: "mapa de constelações",
    title: "Tecnologias",
    hint: "Clique em uma estrela para ver os projetos que usam essa tecnologia.",
    techOf: "Tecnologias de {group}",
    filter: "Ver projetos com {skill}",
  },

  experience: {
    kicker: "trajetória",
    title: "Experiência",
    workTitle: "Trabalho",
    eduTitle: "Formação",
    work: [
      {
        period: "2025 — hoje",
        role: "Desenvolvedora web freelancer",
        org: "Autônoma",
        text: "Sites institucionais, landing pages e lojas virtuais para pequenos negócios, do mockup ao deploy, com Next.js, React e Tailwind CSS.",
      },
      {
        period: "Em paralelo",
        role: "Designer para e-sports",
        org: "Times de e-sports",
        text: "Identidades visuais, uniformes, overlays de live e artes de jogos e campeonatos.",
      },
    ],
    education: [
      {
        period: "Conclusão em dez/2026",
        role: "Técnico em Desenvolvimento de Sistemas",
        org: "Etec Dr. Demétrio Azevedo Jr.",
      },
      {
        period: "Início em 2027",
        role: "Tecnologia em Análise e Desenvolvimento de Sistemas",
        org: "FAIT · Itapeva/SP",
      },
    ],
  },

  cosmos: {
    kicker: "extra · ao vivo do cosmos",
    title: "Céu de hoje",
    apod: "foto astronômica do dia",
    credit: "Imagem: {credit} · via NASA APOD",
    viewNasa: "Ver na NASA",
    originalLanguage: "Texto original da NASA, em inglês.",
  },

  moon: {
    label: "fase da lua",
    phases: [
      "Lua nova",
      "Lua crescente",
      "Quarto crescente",
      "Gibosa crescente",
      "Lua cheia",
      "Gibosa minguante",
      "Quarto minguante",
      "Lua minguante",
    ],
    fallback: "Lua",
    calculating: "Calculando...",
    illumination: "Iluminação",
    nextFull: "Próxima cheia",
    today: "hoje",
    inDays: "em {n} dias",
    note: "Fase aproximada, vista do hemisfério sul.",
  },

  contact: {
    kicker: "contato",
    title: "Vamos conversar?",
    text: "Estou buscando minha primeira vaga como desenvolvedora. Se o meu perfil combina com o seu time, fale comigo pelo canal que preferir.",
    email: "E-mail",
    linkedin: "LinkedIn",
    github: "GitHub",
    whatsapp: "WhatsApp",
    resume: "Baixar currículo",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
    freelaText: "Precisa de um site ou loja virtual para o seu negócio?",
    freelaLink: "Conheça meus serviços de freela",
  },

  footer: {
    rights: "Todos os direitos reservados.",
    made: "Feito com Next.js, Tailwind CSS e poeira estelar.",
    paletteHint: "Dica: aperte Ctrl K para navegar pelo site.",
  },

  freela: {
    metaTitle: "Freelas — Lia Lima",
    metaDescription: "Sites, lojas virtuais, bots e artes para e-sports, do design ao deploy.",
    kicker: "// freelas",
    title: "Projetos sob medida",
    text: "Além de buscar uma vaga, atendo projetos como freelancer. Do design ao deploy, com o mesmo cuidado que coloco no meu portfólio.",
    cta: "Pedir um orçamento",
    closing: "Tem um projeto em mente? Me conta a ideia.",
    servicesKicker: "serviços",
    servicesTitle: "O que eu faço",
    services: [
      { title: "Landing pages", text: "Uma página focada em apresentar e vender um produto ou serviço." },
      { title: "Sites institucionais", text: "A presença on-line da sua empresa, rápida e fácil de atualizar." },
      { title: "Lojas virtuais", text: "Catálogo, carrinho e pedido direto pelo WhatsApp ou com pagamento." },
      { title: "Bots para Discord", text: "Automação para comunidades: cargos, avisos, comandos e moderação." },
      { title: "Bots para WhatsApp", text: "Respostas automáticas e atendimento inicial para o seu negócio." },
      { title: "Design para e-sports e lives", text: "Logos, banners, thumbnails e kits de overlay estático ou animado." },
    ],
    processKicker: "processo",
    processTitle: "Como funciona",
    process: [
      { title: "Conversa", text: "Você me conta a ideia, o público e o prazo." },
      { title: "Proposta", text: "Envio escopo, etapas e valor por escrito." },
      { title: "Design", text: "Você aprova o visual antes de qualquer código." },
      { title: "Desenvolvimento", text: "Construo, testo no celular e no computador." },
      { title: "Entrega", text: "Publico o site e mostro como cuidar dele." },
    ],
    galleryTitle: "Artes para e-sports",
  },

  quote: {
    kicker: "// novo contato",
    title: "Vamos falar do seu projeto?",
    text: "Conte em poucas linhas o que você quer construir. Eu respondo com os próximos passos.",
    name: "Nome",
    namePlaceholder: "Como posso te chamar?",
    message: "Mensagem",
    messagePlaceholder: "Fale sobre o projeto, prazo e o que você imagina.",
    send: "Enviar mensagem",
    greeting: "Olá, {name}! Meu nome é {from} e gostaria de um orçamento.",
    subject: "Orçamento — {from}",
    readyTitle: "Mensagem pronta, {name}.",
    readyText: "Abri o aplicativo com o texto preenchido. É só confirmar o envio por lá.",
    close: "Fechar",
  },

  stella: {
    greeting: "Olá, viajante. Sou a Stella, a IA de bordo da Lia. Posso te mostrar os projetos, a experiência dela ou como entrar em contato.",
    suggestions: ["Quem é a Lia?", "Qual o projeto mais complexo?", "Como falo com ela?"],
    caseSuggestion: "Como o Stellaris foi feito?",
    lostSignal: "Perdi o sinal por um instante. Tente de novo.",
    dialog: "Chat com a Stella",
    subtitle: "IA de bordo",
    closeChat: "Fechar chat",
    open: "Falar com a Stella, a IA de bordo",
    closeStella: "Fechar a Stella",
    thinking: "calculando rota...",
    placeholder: "Enviar transmissão...",
    inputLabel: "Mensagem para a Stella",
    send: "Enviar",
    nudge: "Quer saber mais sobre algum projeto? Eu te conto.",
    quoteGreeting: "Olá, Lia! Vim pelo seu portfólio e quero um orçamento.",
    sendWhatsapp: "Enviar pelo WhatsApp",
    sendEmail: "Enviar por e-mail",
    quoteSubject: "Orçamento pelo portfólio",
  },

  palette: {
    open: "Abrir navegação rápida",
    title: "Navegação rápida",
    placeholder: "Para onde vamos?",
    empty: "Nada encontrado nesta galáxia.",
    groups: { sections: "Seções", pages: "Páginas", actions: "Ações" },
    home: "Início",
    caseStellaris: "Case: Stellaris",
    toggleTheme: "Alternar tema claro/escuro",
    switchLanguage: "Switch to English",
    askStella: "Falar com a Stella",
    copyEmail: "Copiar e-mail",
    openGithub: "Abrir GitHub",
    openLinkedin: "Abrir LinkedIn",
    resume: "Baixar currículo",
    hint: "↑↓ para navegar · Enter para abrir · Esc para fechar",
  },

  space: {
    observatoryOn: "Modo observatório: ver só o céu",
    observatoryOff: "Voltar ao site",
    nebula: "Trocar cor do céu. Atual: {name}",
    nebulas: { azul: "Nebulosa azul", rosa: "Nebulosa rosa", verde: "Nebulosa verde" },
  },

  stellaris: {
    metaTitle: "Stellaris — Lia Lima",
    back: "voltar aos projetos",
    caseLabel: "case · app mobile",
    codeGithub: "Código no GitHub",
    download: "Baixar o app (Android)",
    demo: "demonstração",
    appMobile: "app mobile",
    demoSoon: "Demonstração em breve",
    demoAria: "Vídeo de demonstração do Stellaris",
    logoAlt: "Logo do Stellaris",
    screensKicker: "interface",
    screensTitle: "Telas do app",
    whyKicker: "origem",
    whyTitle: "Por que eu criei o Stellaris",
    nameKicker: "o nome",
    nameTitle: "Por que Stellaris",
    nameTerms: { origin: "origem", meaning: "significado", root: "raiz" },
    featuresKicker: "o que ele faz",
    featuresTitle: "Funcionalidades",
    roadmap: "próximas missões",
    gallery: {
      zoom: "Ampliar tela: {caption}",
      prev: "Tela anterior",
      next: "Próxima tela",
    },
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: "Lia Lima — Full-Stack Developer · UI/UX",
    description:
      "Portfolio of Lia Lima, full-stack developer and interface designer. React, Next.js, TypeScript, NestJS and PostgreSQL.",
  },
  role: "Full-Stack Developer · UI/UX",
  pitch: "I build websites and web and mobile apps with React, Next.js, NestJS and PostgreSQL, from design to deploy.",

  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    experience: "Experience",
    contact: "Contact",
    freela: "Freelance",
  },
  a11y: {
    mainNav: "Main navigation",
    backHome: "back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    close: "Close",
    skipToContent: "Skip to content",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  language: {
    other: "PT",
    switch: "Mudar para português",
  },

  intro: {
    skip: "Skip",
  },

  ufo: {
    hello: "Hello, earthling! 👋",
  },

  hero: {
    kicker: "// portfolio · 2026",
    available: "Open to junior roles · on-site, hybrid or remote",
    ctaProjects: "See projects",
    resume: "Résumé",
    telescope: "// spiral galaxy simulated in canvas · move your mouse",
  },

  about: {
    kicker: "who I am",
    title: "About me",
    lead: "I'm Lia, a full-stack developer and interface designer.",
    paragraphs: [
      "Since 2025 I've been building websites, online stores and apps as a freelancer, taking care of the whole project: from mockup to deploy.",
      "I also work as a designer for e-sports teams, creating visual identities, jerseys and tournament graphics. That's why I treat code and design as one discipline.",
      "I finish my technical degree in Systems Development at Etec in December 2026 and start a degree in Systems Analysis and Development in 2027.",
    ],
    focus: [
      { title: "Front-end", text: "React, Next.js and React Native, with fast and accessible interfaces." },
      { title: "Back-end", text: "APIs with Node.js and NestJS, data with PostgreSQL and Prisma." },
      { title: "UI/UX", text: "From mockup to final screen, keeping the brand identity intact." },
      { title: "Astronomy", text: "My passion outside code, and the origin of this visual universe." },
    ],
  },

  projects: {
    kicker: "missions",
    title: "Projects",
    details: "See details",
    case: "Case study",
    back: "Back",
    challenge: "Challenge",
    did: "What I did",
    live: "Live",
    code: "Code",
    tech: "Technologies",
    filtering: "Projects with {skill}",
    noMatch: "No featured project uses {skill} yet.",
    clear: "Show all",
    status: {
      concluida: "Completed",
      "em-orbita": "Evolving",
      "em-construcao": "In progress",
    },
  },

  skills: {
    kicker: "constellation map",
    title: "Skills",
    hint: "Click a star to see the projects that use that technology.",
    techOf: "{group} technologies",
    filter: "Show projects with {skill}",
  },

  experience: {
    kicker: "journey",
    title: "Experience",
    workTitle: "Work",
    eduTitle: "Education",
    work: [
      {
        period: "2025 — present",
        role: "Freelance web developer",
        org: "Self-employed",
        text: "Institutional websites, landing pages and online stores for small businesses, from mockup to deploy, with Next.js, React and Tailwind CSS.",
      },
      {
        period: "In parallel",
        role: "E-sports designer",
        org: "E-sports teams",
        text: "Visual identities, jerseys, stream overlays and match and tournament graphics.",
      },
    ],
    education: [
      {
        period: "Graduating Dec 2026",
        role: "Technical degree in Systems Development",
        org: "Etec Dr. Demétrio Azevedo Jr.",
      },
      {
        period: "Starting 2027",
        role: "Associate degree in Systems Analysis and Development",
        org: "FAIT · Itapeva, Brazil",
      },
    ],
  },

  cosmos: {
    kicker: "bonus · live from the cosmos",
    title: "Tonight's sky",
    apod: "astronomy picture of the day",
    credit: "Image: {credit} · via NASA APOD",
    viewNasa: "View on NASA",
    originalLanguage: "Original text by NASA.",
  },

  moon: {
    label: "moon phase",
    phases: [
      "New moon",
      "Waxing crescent",
      "First quarter",
      "Waxing gibbous",
      "Full moon",
      "Waning gibbous",
      "Last quarter",
      "Waning crescent",
    ],
    fallback: "Moon",
    calculating: "Calculating...",
    illumination: "Illumination",
    nextFull: "Next full moon",
    today: "today",
    inDays: "in {n} days",
    note: "Approximate phase, seen from the southern hemisphere.",
  },

  contact: {
    kicker: "contact",
    title: "Let's talk?",
    text: "I'm looking for my first developer role. If my profile fits your team, reach out through whichever channel you prefer.",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    whatsapp: "WhatsApp",
    resume: "Download résumé",
    copy: "Copy email",
    copied: "Email copied",
    freelaText: "Need a website or online store for your business?",
    freelaLink: "See my freelance services",
  },

  footer: {
    rights: "All rights reserved.",
    made: "Built with Next.js, Tailwind CSS and stardust.",
    paletteHint: "Tip: press Ctrl K to navigate the site.",
  },

  freela: {
    metaTitle: "Freelance — Lia Lima",
    metaDescription: "Websites, online stores, bots and e-sports graphics, from design to deploy.",
    kicker: "// freelance",
    title: "Tailor-made projects",
    text: "Besides looking for a job, I take on freelance projects. From design to deploy, with the same care I put into my portfolio.",
    cta: "Request a quote",
    closing: "Have a project in mind? Tell me the idea.",
    servicesKicker: "services",
    servicesTitle: "What I do",
    services: [
      { title: "Landing pages", text: "A single page focused on presenting and selling a product or service." },
      { title: "Institutional websites", text: "Your company's online presence, fast and easy to update." },
      { title: "Online stores", text: "Catalog, cart and orders straight to WhatsApp or with payments." },
      { title: "Discord bots", text: "Community automation: roles, announcements, commands and moderation." },
      { title: "WhatsApp bots", text: "Automatic replies and first-line support for your business." },
      { title: "E-sports and stream design", text: "Logos, banners, thumbnails and static or animated overlay kits." },
    ],
    processKicker: "process",
    processTitle: "How it works",
    process: [
      { title: "Talk", text: "You tell me the idea, the audience and the deadline." },
      { title: "Proposal", text: "I send scope, steps and price in writing." },
      { title: "Design", text: "You approve the look before any code." },
      { title: "Development", text: "I build it and test it on phone and desktop." },
      { title: "Delivery", text: "I publish the site and show you how to look after it." },
    ],
    galleryTitle: "E-sports graphics",
  },

  quote: {
    kicker: "// new contact",
    title: "Let's talk about your project?",
    text: "Tell me in a few lines what you want to build. I'll reply with the next steps.",
    name: "Name",
    namePlaceholder: "What should I call you?",
    message: "Message",
    messagePlaceholder: "Tell me about the project, the deadline and what you have in mind.",
    send: "Send message",
    greeting: "Hi, {name}! My name is {from} and I'd like a quote.",
    subject: "Quote — {from}",
    readyTitle: "Message ready, {name}.",
    readyText: "I opened the app with the text filled in. Just confirm sending it there.",
    close: "Close",
  },

  stella: {
    greeting: "Hello, traveler. I'm Stella, Lia's onboard AI. I can show you her projects, her experience or how to get in touch.",
    suggestions: ["Who is Lia?", "What's her most complex project?", "How do I contact her?"],
    caseSuggestion: "How was Stellaris built?",
    lostSignal: "I lost the signal for a moment. Please try again.",
    dialog: "Chat with Stella",
    subtitle: "onboard AI",
    closeChat: "Close chat",
    open: "Talk to Stella, the onboard AI",
    closeStella: "Close Stella",
    thinking: "plotting a course...",
    placeholder: "Send a transmission...",
    inputLabel: "Message to Stella",
    send: "Send",
    nudge: "Want to know more about a project? I can tell you.",
    quoteGreeting: "Hi, Lia! I found your portfolio and I'd like a quote.",
    sendWhatsapp: "Send via WhatsApp",
    sendEmail: "Send by email",
    quoteSubject: "Quote from your portfolio",
  },

  palette: {
    open: "Open quick navigation",
    title: "Quick navigation",
    placeholder: "Where to?",
    empty: "Nothing found in this galaxy.",
    groups: { sections: "Sections", pages: "Pages", actions: "Actions" },
    home: "Home",
    caseStellaris: "Case study: Stellaris",
    toggleTheme: "Toggle light/dark theme",
    switchLanguage: "Mudar para português",
    askStella: "Talk to Stella",
    copyEmail: "Copy email",
    openGithub: "Open GitHub",
    openLinkedin: "Open LinkedIn",
    resume: "Download résumé",
    hint: "↑↓ to move · Enter to open · Esc to close",
  },

  space: {
    observatoryOn: "Observatory mode: show only the sky",
    observatoryOff: "Back to the site",
    nebula: "Change sky color. Current: {name}",
    nebulas: { azul: "Blue nebula", rosa: "Pink nebula", verde: "Green nebula" },
  },

  stellaris: {
    metaTitle: "Stellaris — Lia Lima",
    back: "back to projects",
    caseLabel: "case study · mobile app",
    codeGithub: "Code on GitHub",
    download: "Download the app (Android)",
    demo: "demo",
    appMobile: "mobile app",
    demoSoon: "Demo coming soon",
    demoAria: "Stellaris demo video",
    logoAlt: "Stellaris logo",
    screensKicker: "interface",
    screensTitle: "App screens",
    whyKicker: "origin",
    whyTitle: "Why I built Stellaris",
    nameKicker: "the name",
    nameTitle: "Why Stellaris",
    nameTerms: { origin: "origin", meaning: "meaning", root: "root" },
    featuresKicker: "what it does",
    featuresTitle: "Features",
    roadmap: "next missions",
    gallery: {
      zoom: "Enlarge screen: {caption}",
      prev: "Previous screen",
      next: "Next screen",
    },
  },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
