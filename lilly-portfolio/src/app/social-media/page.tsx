import { BarChart3, CalendarDays, Compass, PenTool, Users } from "lucide-react";
import type { Metadata } from "next";
import { InstagramCta, PageShell, PageTitle } from "@/components/PageShell";
import { socialPlans } from "@/data/content";

export const metadata: Metadata = {
  title: "Social Media",
  description:
    "Social media da Lia Lima: experiência na GigaFox Gaming (G4X) e na HizeM E-sports, caso conceito Véspera Esports e planos com objetivos e preços.",
};

const experiences = [
  {
    org: "GigaFox Gaming · G4X",
    text: "Experiência real como social media em org de e-sports: conteúdo para a torcida reconhecer a marca no anúncio, no matchday e no bastidor.",
  },
  {
    org: "HizeM E-sports",
    text: "Experiência real como social media em org de e-sports, trabalhando presença, constância e linguagem nativa do cenário.",
  },
] as const;

const objectives = [
  "Constância sem depender de trend solta",
  "Identidade reconhecível em segundos",
  "Comunidade que conversa com a marca",
  "Matchday e bastidores com sistema pronto",
  "Captação: transformar atenção em orçamento",
] as const;

const process = [
  { icon: Compass, title: "Entender", text: "Marca, torcida, cenário e objetivo antes de qualquer arte." },
  { icon: CalendarDays, title: "Planejar", text: "Pilares, calendário e formatos com função clara em cada rede." },
  { icon: PenTool, title: "Criar", text: "Identidade, posts, legendas, roteiros e vídeo curto no mesmo sistema." },
  { icon: Users, title: "Publicar", text: "Cobertura, comunidade e conversa sem perder a voz da org." },
  { icon: BarChart3, title: "Analisar", text: "Leitura de alcance, salvamentos, compartilhamentos e conversão para ajustar o caminho." },
] as const;

const vesperaPosts = [
  { src: "/social/vespera/01-manifesto.jpg", title: "Manifesto", role: "Identidade e posicionamento" },
  { src: "/social/vespera/02-line.jpg", title: "Anúncio da line", role: "Apresentação do elenco" },
  { src: "/social/vespera/03-matchday.jpg", title: "Matchday", role: "Sistema de cobertura" },
  { src: "/social/vespera/04-bastidores.jpg", title: "Bastidores", role: "Pessoas antes da call" },
  { src: "/social/vespera/05-ritual-da-torcida.jpg", title: "Ritual da torcida", role: "Comunidade e pertencimento" },
] as const;

export default function SocialMediaPage() {
  return (
    <PageShell>
      <PageTitle
        kicker="Social Media"
        title="Eu crio marcas que a torcida reconhece."
        intro="Social media desde 2025, com experiência em org de e-sports e repertório de design e dev por trás de cada post. Estratégia, identidade, calendário, arte, legenda, roteiro e comunidade pensados como um sistema só."
      />

      <section className="mt-14">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Experiência real</h2>
        <ul className="mt-8 grid gap-5 pb-10 md:grid-cols-2">
          {experiences.map((item, index) => (
            <li key={item.org} className={`rounded-3xl border border-lilac/35 p-8 sm:p-10 ${index % 2 ? "bg-cloud" : "bg-white shadow-[0_18px_50px_rgba(90,59,140,0.07)]"}`}>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet">
                Social media · e-sports
              </p>
              <h3 className="mt-3 font-serif text-4xl font-medium tracking-tight text-plum">{item.org}</h3>
              <p className="mt-3 leading-relaxed text-slate">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate/80">
          Os conteúdos antigos dessas orgs foram excluídos, então não invento print nem resultado
          aqui. Para mostrar como eu penso o trabalho hoje, montei o caso conceito abaixo, rotulado
          como fictício do começo ao fim.
        </p>
      </section>

      <section className="mt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-violet">
          Cliente fictício · caso conceito
        </p>
        <h2 className="mt-3 font-serif text-4xl tracking-tight text-plum">Véspera Esports</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate">
          Org fictícia de League of Legends criada para demonstrar processo: lançamento, line,
          matchday, bastidores e ritual da torcida. Marca, jogadores, partidas e situações são
          fictícios; nenhum resultado é apresentado como real.
        </p>
        <ul className="social-strip -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {vesperaPosts.map((post, index) => (
            <li key={post.src} className="w-[72vw] max-w-72 shrink-0 snap-start sm:w-64 lg:w-auto lg:max-w-none">
              <figure>
                <div className="overflow-hidden rounded-3xl border border-lilac/40 bg-white p-1.5 shadow-[0_18px_45px_rgba(90,59,140,0.10)]"><div className="overflow-hidden rounded-[1.35rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.src}
                    alt={`Post conceito da Véspera Esports: ${post.title}`}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                </div>
                <figcaption className="mt-3 flex items-start justify-between gap-3">
                  <span>
                    <span className="block font-serif text-2xl font-medium leading-none text-plum">{post.title}</span>
                    <span className="mt-0.5 block text-xs text-slate/80">{post.role}</span>
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-violet">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Objetivos do trabalho</h2>
          <ul className="mt-6 divide-y divide-lilac/35 border-y border-lilac/35">
            {objectives.map((objective) => (
              <li key={objective} className="py-3.5 text-slate">
                {objective}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Como eu trabalho</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {process.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className={`rounded-3xl border border-lilac/35 p-6 ${index % 2 ? "bg-cloud" : "bg-white shadow-[0_18px_50px_rgba(90,59,140,0.07)]"}`}>
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" className="h-5 w-5 text-violet" strokeWidth={1.6} />
                  <span className="font-mono text-[10px] tracking-[0.18em] text-violet">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-3xl font-medium text-plum">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Planos de social media</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate">
          Cada plano tem objetivo claro. O escopo final a gente fecha em conversa, conforme a
          org, a marca e o ritmo de publicação.
        </p>
        <ul className="mt-8 grid gap-4 pb-8 md:grid-cols-2 xl:grid-cols-3">
          {socialPlans.map((plan, index) => (
            <li key={plan.name} className={`flex flex-col rounded-3xl border border-lilac/35 p-7 ${index % 3 === 1 ? "bg-mist/50" : "bg-white shadow-[0_18px_50px_rgba(90,59,140,0.07)]"}`}>
              <h3 className="font-serif text-3xl font-medium tracking-tight text-plum">{plan.name}</h3>
              <p className="mt-4 font-serif text-5xl font-medium leading-none text-plum">
                {plan.price}
                <span className="ml-2 align-middle text-xs font-normal uppercase tracking-[0.14em] text-slate/80">
                  {plan.unit}
                </span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate">{plan.objective}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate/80">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-violet">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <InstagramCta text="Quer constância e identidade de verdade no perfil? Me chama no direct." />
    </PageShell>
  );
}
