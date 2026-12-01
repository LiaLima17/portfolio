import type { Localized } from "@/i18n/config";

/**
 * Conteúdo da página /projetos/stellaris, em português e inglês.
 * Mídia em public/stellaris/. Arquivo que não existir não aparece.
 */

type Feature = { title: string; text: string };

export const stellaris = {
  version: "1.0.0",
  platform: { pt: "Android · Expo", en: "Android · Expo" } satisfies Localized,
  tagline: { pt: "Um observatório no bolso.", en: "An observatory in your pocket." } satisfies Localized,
  intro: {
    pt: "Stellaris é um app mobile de astronomia que reúne a foto astronômica do dia, as condições de observação, constelações, catálogo de astros e notícias do espaço, com a Stella como guia. O céu 3D guiado pelos sensores está em beta.",
    en: "Stellaris is an astronomy mobile app that brings together the astronomy picture of the day, observing conditions, constellations, a catalog of celestial objects and space news, with Stella as a guide. The sensor-driven 3D sky is in beta.",
  } satisfies Localized,

  video: {
    src: "/stellaris/demo.mp4",
    poster: "/stellaris/poster.jpg",
  },

  screens: [
    { src: "/stellaris/tela-01.jpg", caption: { pt: "Início · a Stella dá as boas-vindas", en: "Home · Stella says hello" } },
    { src: "/stellaris/tela-02.jpg", caption: { pt: "Foto do Dia da NASA", en: "NASA picture of the day" } },
    { src: "/stellaris/tela-03.jpg", caption: { pt: "Céu 3D com sensores (beta)", en: "3D sky with sensors (beta)" } },
    { src: "/stellaris/tela-04.jpg", caption: { pt: "Mapa de constelações", en: "Constellation map" } },
    { src: "/stellaris/tela-05.jpg", caption: { pt: "Catálogo de astros", en: "Celestial catalog" } },
  ] satisfies { src: string; caption: Localized }[],

  // RASCUNHO: reescreva com a sua história
  whyText: {
    pt: [
      "Astronomia virou meu hiperfoco. Quanto mais eu lia sobre nebulosas, buracos negros e galáxias, mais eu sentia falta de um lugar que juntasse tudo isso de um jeito bonito e fácil de explorar.",
      "Muitos apps sobre o céu misturam astronomia com signos. Eu queria o contrário: um app que fosse sobre ciência, com dados reais da NASA e notícias do espaço, mas com uma interface que desse vontade de abrir todas as noites.",
      "O Stellaris também foi o meu laboratório: um projeto completo de ponta a ponta, do design das telas à integração com APIs, para provar a mim mesma que eu conseguia transformar uma paixão em produto.",
    ],
    en: [
      "Astronomy became my obsession. The more I read about nebulae, black holes and galaxies, the more I missed a place that brought it all together in a beautiful, easy-to-explore way.",
      "Many sky apps mix astronomy with horoscopes. I wanted the opposite: an app about science, with real NASA data and space news, but with an interface that makes you want to open it every night.",
      "Stellaris was also my lab: an end-to-end project, from screen design to API integration, to prove to myself that I could turn a passion into a product.",
    ],
  } satisfies Localized<string[]>,

  name: {
    origin: { pt: "do latim stellaris", en: "from Latin stellaris" } satisfies Localized,
    meaning: { pt: "“estelar”, “que pertence às estrelas”", en: "“stellar”, “belonging to the stars”" } satisfies Localized,
    root: { pt: "stella = estrela", en: "stella = star" } satisfies Localized,
    text: {
      pt: [
        "Stellaris vem do latim e quer dizer “das estrelas”. Eu queria um nome que soasse como uma nave, um sistema, algo que já carregasse o céu dentro dele.",
        "A mesma raiz batiza a Stella, a mascote astronauta que acompanha quem usa o app. Stella é a estrela; Stellaris é tudo o que pertence a ela.",
      ],
      en: [
        "Stellaris comes from Latin and means “of the stars”. I wanted a name that sounded like a ship, a system, something that already carried the sky inside it.",
        "The same root names Stella, the astronaut mascot who guides the app's users. Stella is the star; Stellaris is everything that belongs to her.",
      ],
    } satisfies Localized<string[]>,
  },

  features: {
    pt: [
      { title: "Foto do Dia", text: "A imagem astronômica do dia da NASA (APOD), com um fato espacial do dia." },
      { title: "Clima de observação", text: "Índice do céu pela sua localização: nuvens, umidade, vento e o melhor horário." },
      {
        title: "Céu 3D ao vivo (beta)",
        text: "Aponte o celular e veja as constelações, guiado por giroscópio e bússola. Funciona na versão de desenvolvimento e chega ao APK na próxima versão.",
      },
      { title: "Lua e calendário", text: "Fase da Lua calculada no aparelho e próximos eventos, como chuvas de meteoros." },
      { title: "Catálogo e notícias", text: "Astros com fotos da NASA Image Library e notícias via Spaceflight News." },
      { title: "Stella", text: "Mascote guia com visuais e expressões diferentes para escolher." },
    ],
    en: [
      { title: "Picture of the Day", text: "NASA's astronomy picture of the day (APOD), with a daily space fact." },
      { title: "Observing conditions", text: "A sky index for your location: clouds, humidity, wind and the best time to look up." },
      {
        title: "Live 3D sky (beta)",
        text: "Point your phone and see the constellations, driven by gyroscope and compass. Works in the development build and arrives in the APK in the next version.",
      },
      { title: "Moon and calendar", text: "Moon phase calculated on the device and upcoming events, like meteor showers." },
      { title: "Catalog and news", text: "Celestial objects with photos from the NASA Image Library and news from Spaceflight News." },
      { title: "Stella", text: "A guide mascot with different looks and expressions to choose from." },
    ],
  } satisfies Localized<Feature[]>,

  stack: ["React Native", "Expo", "Expo Router", "TypeScript", "NativeWind", "NASA APOD", "Spaceflight News API"],

  roadmap: {
    pt: ["Céu 3D estável no APK", "Identificação de astros por foto", "Lojinha de acessórios de astronomia"],
    en: ["Stable 3D sky in the APK", "Identify celestial objects from a photo", "Astronomy accessories shop"],
  } satisfies Localized<string[]>,

  /** Links: vazio = botão não aparece. */
  github: "",
  download: "",
};
