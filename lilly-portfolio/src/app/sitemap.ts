import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { site } from "@/lib/site";

/** Lista de páginas para o Google, nos dois idiomas. Fica em /sitemap.xml. */
const paths = ["", "/projetos/stellaris", "/freela"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          "pt-BR": `${site.url}/pt${path}`,
          en: `${site.url}/en${path}`,
        },
      },
    })),
  );
}
