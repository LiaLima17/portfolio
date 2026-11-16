/**
 * Conteúdo da seção de e-sports.
 */

/** O que você faz para o cenário. Ajuste para os serviços que você realmente oferece. */
export const esportsServices = ["Banners", "Overlays de live", "Logos e escudos", "Thumbnails", "Posts de anúncio"];

export type EsportsArt = {
  title: string;
  /** Tipo da peça: "Banner", "Overlay", "Logo"... */
  kind: string;
  /** Arquivo dentro de /public/esports (ex.: "/esports/banner-time.png"). */
  image: string;
};

/**
 * Galeria de artes. Enquanto a lista estiver vazia, a galeria não aparece no site.
 * Para adicionar: coloque a imagem em /public/esports e inclua um item aqui, por exemplo:
 *
 *   { title: "Banner do time", kind: "Banner", image: "/esports/banner-time.png" },
 */
export const esportsArts: EsportsArt[] = [];
