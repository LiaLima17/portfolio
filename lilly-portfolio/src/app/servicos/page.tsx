import { ArrowUpRight, Instagram } from "lucide-react";
import type { Metadata } from "next";
import { PageShell, PageTitle } from "@/components/PageShell";
import { priceGroups, priceTerms } from "@/data/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Serviços e preços",
  description:
    "Todos os serviços da Lia Lima com preços: desenvolvimento web, design, social media, games e criadores e combo de lançamento. Orçamento pelo Instagram @lillyz_dev.",
};

export default function ServicosPage() {
  return (
    <PageShell>
      <PageTitle
        kicker="Serviços/Preços"
        title="Tudo que eu faço, com preço na mesa."
        intro="Dev, design, social media, games e criadores em um lugar só. Achou o que precisa? Me chama no Instagram, conta a ideia e a gente fecha escopo, prazo e valor final em conversa."
      />

      <section className="mt-10 rounded-3xl bg-violet p-7 text-white sm:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/80">Promoção</p>
        <h2 className="mt-3 font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
          Levando 3 serviços, 20% de desconto no total.
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/85">
          Vale combinando dev, design, social media, games e criadores. Monta teu combo e me chama
          no Instagram que eu fecho o valor com o desconto aplicado.
        </p>
      </section>

      <nav aria-label="Categorias de serviço" className="mt-10 flex flex-wrap gap-2">
        {priceGroups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="rounded-full border border-lilac/40 bg-white px-4 py-2 text-sm text-slate transition hover:border-violet hover:bg-cloud hover:text-violet"
          >
            {group.title}
          </a>
        ))}
      </nav>

      {priceGroups.map((group, groupIndex) => (
        <section key={group.id} id={group.id} className={`mt-16 scroll-mt-32 rounded-3xl border border-lilac/35 p-6 sm:p-10 ${groupIndex % 2 ? "bg-cloud" : "bg-white shadow-[0_18px_50px_rgba(90,59,140,0.07)]"}`}>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h2 className="font-serif text-5xl font-medium leading-none tracking-tight text-plum">{group.title}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate/80">{group.intro}</p>
          </div>
          <ul className="mt-7 divide-y divide-lilac/35 border-y border-lilac/35">
            {group.items.map((item) => (
              <li key={item.name} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-4 sm:px-2">
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-2xl font-medium leading-tight text-plum">{item.name}</span>
                  {item.note && (
                    <span className="mt-1 block text-sm leading-relaxed text-slate/80">{item.note}</span>
                  )}
                </span>
                <span className="shrink-0 rounded-full bg-mist/70 px-3.5 py-1.5 font-mono text-[14px] font-semibold tracking-tight text-plum">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-16 grid gap-10 rounded-3xl border border-lilac/35 bg-cloud p-7 text-plum sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-5xl font-medium tracking-tight text-ink">Como funciona</h2>
          <ul className="mt-5 space-y-2.5 leading-relaxed text-slate">
            {priceTerms.map((term) => (
              <li key={term} className="flex gap-3">
                <span aria-hidden="true" className="text-violet">·</span>
                {term}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-slate">
            Não achou exatamente o que procura? Site, loja, post, roupa de Roblox, banner, kit de
            canal, media kit e o que mais for design, desenvolvimento ou mídia social: me conta a
            ideia que eu monto o escopo.
          </p>
        </div>
        <div className="flex flex-col items-start justify-center gap-4 lg:col-span-5">
          <p className="font-serif text-4xl italic leading-tight text-ink">
            Orçamento direto comigo, sem robô e sem formulário eterno.
          </p>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-sm font-semibold text-white transition hover:bg-plum"
          >
            <Instagram aria-hidden="true" className="h-4 w-4" />
            Pedir orçamento no Instagram
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <p className="text-sm text-slate">{site.instagram.handle} · respondo no direct</p>
        </div>
      </section>
    </PageShell>
  );
}
