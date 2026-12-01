/**
 * Galeria de artes da página /freela.
 * Enquanto a lista estiver vazia, a galeria não aparece no site.
 * Para adicionar: coloque a imagem em /public/esports e inclua um item, por exemplo:
 *
 *   { title: "Banner do time", kind: "Banner", image: "/esports/banner-time.png" },
 */
export type Art = {
  title: string;
  /** Tipo da peça: "Banner", "Overlay", "Logo"... */
  kind: string;
  image: string;
};

export const arts: Art[] = [];
