import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lia Lima — Dev full-stack, designer e social media",
  description:
    "Oi, eu sou a Lia Lima, de Itapeva/SP. Dev full-stack, designer e social media. Design desde 2020, desenvolvimento desde 2024 e social media desde 2025.",
};

const chapters = [
  { href: "/sobre-mim", label: "Sobre mim", note: "quem eu sou, redes, gostos e música" },
  { href: "/dev", label: "Dev", note: "projetos de casa, prévias e sala de aula" },
  { href: "/design", label: "Design", note: "posts, identidade, kits e artes" },
  { href: "/social-media", label: "Social Media", note: "experiências, caso conceito e planos" },
  { href: "/servicos", label: "Serviços/Preços", note: "tudo que eu faço e quanto custa" },
] as const;

const facts = [
  { value: "22", label: "anos · Itapeva/SP" },
  { value: "2020", label: "design desde" },
  { value: "2024", label: "dev desde" },
  { value: "2025", label: "social media desde" },
] as const;

export default function Home() {
  return (
    <main className="bg-paper text-plum">
      {/* Home tipográfica e editorial: sem foto, sem personagem. */}
      <section className="px-5 pb-24 pt-36 sm:px-8 sm:pt-44 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="animate-rise-in font-mono text-[11px] uppercase tracking-[0.34em] text-violet">
            Itapeva/SP · dev · design · social media
          </p>
          <h1
            className="mt-8 animate-rise-in font-serif text-[clamp(5.5rem,16vw,13rem)] font-medium leading-[0.82] tracking-[-0.04em] text-plum"
            style={{ animationDelay: "80ms" }}
          >
            Lia Lima
          </h1>
          <p
            className="mt-10 max-w-3xl animate-rise-in font-serif text-[clamp(2rem,5vw,3.6rem)] font-medium leading-[1.05] tracking-tight text-plum"
            style={{ animationDelay: "160ms" }}
          >
            Dev full-stack, designer e social media. Crio sites, marcas e conteúdo com
            identidade, sem cara de template.
          </p>
          <p
            className="mt-7 max-w-2xl animate-rise-in text-lg leading-relaxed text-slate"
            style={{ animationDelay: "230ms" }}
          >
            Tenho 22 anos e trabalho entre código, design e comunidade. Aqui cada assunto tem
            sua página: é só escolher por onde começar.
          </p>
          <div
            className="mt-10 flex flex-wrap gap-3 animate-rise-in"
            style={{ animationDelay: "300ms" }}
          >
            <Link href="/sobre-mim" className="btn-primary px-8">
              Conhecer
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/servicos" className="btn-ghost">
              Ver serviços e preços
            </Link>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Instagram aria-hidden="true" className="h-4 w-4" />
              {site.instagram.handle}
            </a>
          </div>

          <dl className="mt-20 grid grid-cols-2 border-y border-lilac/25 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border-lilac/25 px-2 py-8 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
                <dd className="font-serif text-5xl font-medium leading-none text-violet">{fact.value}</dd>
                <dt className="mt-2 text-xs uppercase tracking-[0.18em] text-violet">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Índice editorial claro das páginas. */}
      <section className="border-t border-lilac/30 bg-cloud px-5 py-24 text-ink sm:px-8 sm:py-32 lg:px-12">
        <Reveal className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-violet">Explorar</p>
          <h2 className="mt-5 max-w-3xl font-serif text-[clamp(3rem,8vw,6rem)] font-medium leading-[0.92] tracking-[-0.03em]">
            Por onde tu quer começar?
          </h2>
          <nav aria-label="Explorar o site" className="mt-14">
            <ul className="divide-y divide-violet/25 border-y border-violet/25">
              {chapters.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-baseline gap-5 py-6 transition hover:bg-white/80 sm:gap-9 sm:px-4"
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-violet">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-4xl font-medium leading-none tracking-tight transition group-hover:translate-x-1 sm:text-5xl">
                      {item.label}
                    </span>
                    <span className="ml-auto hidden text-right text-sm text-slate md:block">
                      {item.note}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 self-center text-violet transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </section>
    </main>
  );
}
