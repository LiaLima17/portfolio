import type { Metadata } from "next";
import { InstagramCta, PageShell, PageTitle } from "@/components/PageShell";
import { designCategories, designGalleryGroups } from "@/data/content";

export const metadata: Metadata = {
  title: "Design",
  description:
    "Design da Lia Lima desde 2020: posts e carrosséis, identidade visual, banners, kit Twitch e YouTube, roupa de Roblox, estampa de camisa, media kit, figurinhas e artes de e-sports.",
};

export default function DesignPage() {
  return (
    <PageShell>
      <PageTitle
        kicker="Design"
        title="Arte que a pessoa reconhece de longe."
        intro="Design é o meu começo, desde 2020. Faço do post solto à identidade completa: feed, banner, kit de canal, roupa de Roblox, estampa, media kit e arte de org. Tudo com hierarquia clara e a cara da marca, sem encher de efeito."
      />

      <section className="mt-14">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Trabalhos e categorias</h2>
        <ul className="mt-8 grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
          {designCategories.map((category, index) => (
            <li key={category.title} className={`rounded-3xl border border-lilac/35 p-7 ${index % 3 === 1 ? "bg-cloud" : "bg-white shadow-[0_18px_50px_rgba(90,59,140,0.07)]"}`}>
              <h3 className="font-serif text-3xl font-medium tracking-tight text-plum">{category.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{category.text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <li key={item} className="rounded-full border border-lilac/35 px-2.5 py-1 text-xs text-slate/80">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {designGalleryGroups.map((group) => (
        <section key={group.title} className="mt-20">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">{group.title}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate">{group.note}</p>
          <ul className={`mt-8 grid gap-4 ${group.wide ? "sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"}`}>
            {group.items.map((piece) => (
              <li key={piece.src}>
                <figure>
                  <div className="overflow-hidden rounded-3xl border border-lilac/40 bg-white p-1.5 shadow-[0_18px_45px_rgba(90,59,140,0.10)]"><div className="overflow-hidden rounded-[1.35rem]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={piece.src}
                      alt={`${piece.title} (${piece.label})`}
                      loading="lazy"
                      className={`${group.wide ? "aspect-video" : "aspect-[4/5]"} w-full object-cover transition duration-700 hover:scale-[1.025]`}
                    />
                  </div>
                  </div>
                  <figcaption className="mt-3">
                    <span className="block font-serif text-2xl font-medium text-plum">{piece.title}</span>
                    <span className="mt-0.5 block text-xs text-slate/80">{piece.label}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <InstagramCta text="Precisa de arte com identidade de verdade? Me chama no direct e a gente fecha o escopo." />
    </PageShell>
  );
}
