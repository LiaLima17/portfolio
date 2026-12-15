import { ArrowUpRight, Coffee, Gamepad2, Github, Globe, Instagram, Music2, Palette } from "lucide-react";
import type { Metadata } from "next";
import { InstagramCta, PageShell, PageTitle } from "@/components/PageShell";
import PortraitFrame from "@/components/PortraitFrame";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre mim",
  description:
    "Lia Lima, 22 anos, de Itapeva/SP: redes sociais, hobbies, gostos, música e a linha do tempo de design, dev e social media.",
};

const timeline = [
  {
    year: "2020",
    title: "Design",
    text: "Comecei no design e nunca mais larguei: post, identidade, estampa, banner e tudo que precisa ser reconhecido de longe.",
  },
  {
    year: "2024",
    title: "Desenvolvimento",
    text: "Entrei para o dev com JavaScript, React e Next.js. Hoje construo o site inteiro, do layout ao deploy.",
  },
  {
    year: "2025",
    title: "Social media",
    text: "Passei a cuidar de presença e comunidade também: estratégia, calendário, conteúdo e conversa com a torcida.",
  },
] as const;

const tastes = [
  { icon: Palette, title: "Dark e emo", text: "Preto, colagem e aquele clima de madrugada que vira identidade visual." },
  { icon: Music2, title: "Música pesada", text: "Rock e metal como trilha de trabalho, do rascunho ao deploy." },
  { icon: Coffee, title: "Café e anime", text: "Companhia oficial de madrugada de código, arte e episódio repetido." },
  { icon: Gamepad2, title: "Valorant", text: "Main Miks, controller. Paciência, smoke no lugar certo e call curta." },
] as const;

export default function SobreMimPage() {
  return (
    <PageShell>
      <PageTitle
        kicker="Sobre mim"
        title="Prazer, eu sou a Lia."
        intro="Tenho 22 anos, moro em Itapeva/SP e junto três frentes que para mim são uma só: design, código e comunidade. Aqui é a parte pessoal: quem eu sou quando fecho o editor."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <figure className="lg:col-span-5">
          <PortraitFrame
            alt="Foto de Lia Lima"
            priority
            className="mx-auto w-full max-w-[24rem]"
          />
          <figcaption className="mt-7 text-center">
            <span className="block font-serif text-3xl font-medium text-plum">Lia Lima</span>
            <span className="mt-1 block text-sm text-slate/80">22 anos · Itapeva/SP</span>
          </figcaption>
        </figure>

        <div className="lg:col-span-7">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Onde me encontrar</h2>
          <ul className="mt-5 divide-y divide-lilac/35 border-y border-lilac/35">
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-4 transition hover:bg-cloud sm:px-3"
              >
                <Instagram aria-hidden="true" className="h-5 w-5 text-violet" />
                <span className="font-semibold text-plum">Instagram</span>
                <span className="text-slate/80">{site.instagram.handle}</span>
                <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 text-violet transition group-hover:text-violet" />
              </a>
            </li>
            <li>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-4 transition hover:bg-cloud sm:px-3"
              >
                <Github aria-hidden="true" className="h-5 w-5 text-violet" />
                <span className="font-semibold text-plum">GitHub</span>
                <span className="text-slate/80">LiaLima17</span>
                <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 text-violet transition group-hover:text-violet" />
              </a>
            </li>
            <li>
              <a
                href={site.socials.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-4 transition hover:bg-cloud sm:px-3"
              >
                <Globe aria-hidden="true" className="h-5 w-5 text-violet" />
                <span className="font-semibold text-plum">Portfólio</span>
                <span className="text-slate/80">lillyggz.vercel.app</span>
                <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 text-violet transition group-hover:text-violet" />
              </a>
            </li>
          </ul>

          <h2 className="mt-12 flex items-center gap-3 font-serif text-4xl font-medium tracking-tight text-plum">
            <Music2 aria-hidden="true" className="h-6 w-6 text-violet" />
            O que toca aqui
          </h2>
          <p className="mt-4 leading-relaxed text-slate">
            Rock e metal são a trilha padrão. Motionless in White é a banda do coração, e
            &ldquo;Love at First Bite&rdquo; é a música que eu coloco no repeat sem pensar duas
            vezes. Evanescence entra como referência de clima: piano, peso e aquela entonação que
            arrepia. É esse som que aparece no meu visual dark, nos posts preto e branco com
            letrinha colorida e nas capas que eu faço.
          </p>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Do que eu gosto</h2>
        <ul className="mt-8 grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-4">
          {tastes.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className={`${index % 2 ? "bg-cloud" : "bg-white shadow-[0_18px_50px_rgba(90,59,140,0.07)]"} rounded-3xl border border-lilac/35 p-7`}>
              <Icon aria-hidden="true" className="h-6 w-6 text-violet" strokeWidth={1.6} />
              <h3 className="mt-4 font-serif text-3xl font-medium text-plum">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate/80">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-plum">Minha linha do tempo</h2>
        <ol className="mt-8 divide-y divide-lilac/35 border-y border-lilac/35">
          {timeline.map((item) => (
            <li key={item.year} className="grid gap-2 py-7 sm:grid-cols-12 sm:gap-6">
              <p className="font-mono text-sm tracking-[0.2em] text-violet sm:col-span-2">{item.year}</p>
              <h3 className="font-serif text-2xl text-plum sm:col-span-3">{item.title}</h3>
              <p className="leading-relaxed text-slate sm:col-span-7">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <InstagramCta text="Quer trocar ideia, pedir orçamento ou só falar de música? Me chama no direct." />
    </PageShell>
  );
}
