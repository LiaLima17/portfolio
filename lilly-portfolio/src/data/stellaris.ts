/**
 * Conteúdo da página /projetos/stellaris.
 * Mídia em public/stellaris/. Arquivo que não existir não aparece.
 */

export const stellaris = {
  version: "1.0.0",
  platform: "Android & iOS · Expo",
  tagline: "Um observatório no bolso.",
  intro:
    "Stellaris é um app mobile de astronomia que reúne a foto astronômica do dia, as condições de observação, um céu 3D guiado pelos sensores do celular, constelações, catálogo de astros e notícias do espaço, com a Stella como guia.",

  video: {
    src: "/stellaris/demo.mp4",
    poster: "/stellaris/poster.jpg",
  },

  screens: [
    { src: "/stellaris/tela-01.jpg", caption: "Início · a Stella dá as boas-vindas" },
    { src: "/stellaris/tela-02.jpg", caption: "Foto do Dia da NASA" },
    { src: "/stellaris/tela-03.jpg", caption: "Céu 3D com sensores" },
    { src: "/stellaris/tela-04.jpg", caption: "Mapa de constelações" },
    { src: "/stellaris/tela-05.jpg", caption: "Catálogo de astros" },
  ],

  // RASCUNHO: reescreva com a sua história
  porQue: [
    "Astronomia virou meu hiperfoco. Quanto mais eu lia sobre nebulosas, buracos negros e galáxias, mais eu sentia falta de um lugar que juntasse tudo isso de um jeito bonito e fácil de explorar.",
    "Muitos apps sobre o céu misturam astronomia com signos. Eu queria o contrário: um app que fosse sobre ciência, com dados reais da NASA e notícias do espaço, mas com uma interface que desse vontade de abrir todas as noites.",
    "O Stellaris também foi o meu laboratório: um projeto completo de ponta a ponta, do design das telas à integração com APIs, para provar a mim mesma que eu conseguia transformar uma paixão em produto.",
  ],

  nome: {
    origem: "do latim stellaris",
    significado: "“estelar”, “que pertence às estrelas”",
    raiz: "stella = estrela",
    texto: [
      "Stellaris vem do latim e quer dizer “das estrelas”. Eu queria um nome que soasse como uma nave, um sistema, algo que já carregasse o céu dentro dele.",
      "A mesma raiz batiza a Stella, a mascote astronauta que acompanha quem usa o app. Stella é a estrela; Stellaris é tudo o que pertence a ela.",
    ],
  },

  features: [
    { title: "Foto do Dia", text: "A imagem astronômica do dia da NASA (APOD), com fato espacial do dia." },
    { title: "Clima de observação", text: "Índice do céu pela sua localização: nuvens, umidade, vento e o melhor horário." },
    { title: "Céu 3D ao vivo", text: "Aponte o celular e veja 88 constelações e 5 mil estrelas, guiado por giroscópio e bússola." },
    { title: "Lua e calendário", text: "Fase da Lua calculada no aparelho e próximos eventos, como chuvas de meteoros." },
    { title: "Catálogo e notícias", text: "29 astros com fotos da NASA Image Library e notícias via Spaceflight News." },
    { title: "Stella", text: "Mascote guia com 6 visuais e expressões diferentes para escolher." },
  ],

  stack: ["React Native", "Expo", "Expo Router", "TypeScript", "NativeWind", "NASA APOD", "Spaceflight News API"],

  roadmap: [
    "Identificação de astros por foto",
    "Lojinha de acessórios de astronomia",
  ],

  gitlab: "",
  download: "",
} as const;