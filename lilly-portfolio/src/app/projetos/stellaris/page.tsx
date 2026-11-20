import { ArrowLeft, ArrowUpRight, Download, Gitlab, PlayCircle, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { QuoteProvider } from "@/components/QuoteProvider";
import SpaceBackground from "@/components/SpaceBackground";
import PhoneFrame from "@/components/stellaris/PhoneFrame";
import ScreenGallery from "@/components/stellaris/ScreenGallery";
import { stellaris } from "@/data/stellaris";

export const metadata: Metadata = {
  title: "Stellaris — Lilly",
  description: stellaris.intro,
};

/* ---------- estilos reutilizados nesta página ---------- */
const glass = "border border-white/10 bg-white/[0.03] backdrop-blur-md shadow-2xl shadow-purple-950/20";
const label = "text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400";

/* ---------- pequenos componentes desta página ---------- */

// Verifica, no servidor, se o arquivo existe em /public
const hasPublicFile = (src: string) => existsSync(path.join(process.cwd(), "public", src));

function Heading({ index, kicker, title }: { index: string; kicker: string; title: string }) {
  return (
    <div className="mb-10 sm:mb-12">
      <p className={`${label} flex items-center gap-3`}>
        <span className="text-violet-400">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-white/20" />
        {kicker}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">{title}</h2>
    </div>
  );
}

// Botão de link; se a URL estiver vazia, não aparece
function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${glass} inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:text-white`}
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

/* ---------- a página ---------- */

export default function StellarisPage() {
  const hasVideo = hasPublicFile(stellaris.video.src);
  const poster = hasPublicFile(stellaris.video.poster) ? stellaris.video.poster : undefined;
  const screens = stellaris.screens.filter((screen) => hasPublicFile(screen.src));

  return (
    <QuoteProvider>
      <SpaceBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <main className="flex-1">
          {/* ===== Topo + vídeo ===== */}
          <section className="px-4 pb-20 pt-32 sm:pt-36">
            <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <Link href="/#projetos" className={`${label} inline-flex items-center gap-2 transition hover:text-white`}>
                  <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  voltar aos projetos
                </Link>

                <p className={`${label} mt-10 flex flex-wrap items-center gap-3 text-sky-300/90`}>
                  <span>case · app mobile</span>
                  <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[10px] tracking-[0.18em] text-sky-200">
                    v{stellaris.version}
                  </span>
                </p>

                <h1 className="mt-4 text-[clamp(3.5rem,11vw,7rem)] font-bold leading-[0.9] tracking-[-0.05em]">
                  <span className="bg-gradient-to-br from-white via-sky-100 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_45px_rgba(129,140,248,0.35)]">
                    Stellaris
                  </span>
                </h1>
                <p className="mt-5 text-2xl font-medium tracking-tight text-white">{stellaris.tagline}</p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">{stellaris.intro}</p>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tecnologias">
                  {stellaris.stack.map((tech) => (
                    <li key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-3">
                  <ActionLink href={stellaris.gitlab}>
                    <Gitlab aria-hidden="true" className="h-4 w-4" />
                    Código no GitLab
                  </ActionLink>
                  <ActionLink href={stellaris.download}>
                    <Download aria-hidden="true" className="h-4 w-4" />
                    Baixar o app
                  </ActionLink>
                </div>
              </div>

              <div>
                <PhoneFrame>
                  {hasVideo ? (
                    <video
                      className="h-full w-full object-cover"
                      src={stellaris.video.src}
                      poster={poster}
                      controls
                      playsInline
                      muted
                      loop
                      preload="metadata"
                      aria-label="Vídeo de demonstração do Stellaris"
                    />
                  ) : poster ? (
                    // Sem vídeo ainda: mostra a tela da logo
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={poster} alt="Logo do Stellaris" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#0a0a18] to-[#140a24] px-6 text-center">
                      <PlayCircle aria-hidden="true" className="h-12 w-12 text-violet-300/70" strokeWidth={1.3} />
                      <p className="text-sm font-medium text-white">Demonstração em breve</p>
                    </div>
                  )}
                </PhoneFrame>
                <p className={`${label} mt-6 text-center text-slate-500`}>
                  {hasVideo ? "demonstração" : "app mobile"} · {stellaris.platform}
                </p>
              </div>
            </div>
          </section>

          {/* ===== Telas ===== */}
          {screens.length > 0 && (
            <section className="px-4 py-20 sm:py-24">
              <div className="mx-auto max-w-6xl">
                <Heading index="01" kicker="interface" title="Telas do app" />
                <ScreenGallery screens={screens} />
              </div>
            </section>
          )}

          {/* ===== Por que criei ===== */}
          <section className="px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl">
              <Heading index="02" kicker="origem" title="Por que eu criei o Stellaris" />
              <div className={`${glass} relative overflow-hidden rounded-3xl p-7 sm:p-10`}>
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />
                <div className="relative max-w-3xl space-y-5 text-[17px] leading-relaxed text-slate-300">
                  {stellaris.porQue.map((paragraph, index) => (
                    <p key={index} className={index === 0 ? "text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl" : ""}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ===== Por que o nome ===== */}
          <section className="px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl">
              <Heading index="03" kicker="o nome" title="Por que Stellaris" />
              <div className="grid gap-6 lg:grid-cols-5">
                <div className={`${glass} relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-2`}>
                  <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-sky-500/15 blur-3xl" />
                  <dl className="relative space-y-6">
                    {[
                      ["origem", stellaris.nome.origem],
                      ["significado", stellaris.nome.significado],
                      ["raiz", stellaris.nome.raiz],
                    ].map(([term, value]) => (
                      <div key={term}>
                        <dt className={`${label} text-slate-500`}>{term}</dt>
                        <dd className="mt-1.5 text-lg font-medium text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="relative mt-10 text-sm tracking-[0.3em] text-slate-500" aria-hidden="true">
                    stel·la·ris
                  </p>
                </div>

                <div className={`${glass} rounded-3xl p-7 sm:p-9 lg:col-span-3`}>
                  <Sparkles aria-hidden="true" className="h-6 w-6 text-violet-300" strokeWidth={1.5} />
                  <div className="mt-5 space-y-5 text-[17px] leading-relaxed text-slate-300">
                    {stellaris.nome.texto.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== Funcionalidades + próximas missões ===== */}
          <section className="px-4 pb-28 pt-20 sm:pb-36">
            <div className="mx-auto max-w-6xl">
              <Heading index="04" kicker="o que ele faz" title="Funcionalidades" />
              <div className="grid gap-6 lg:grid-cols-3">
                <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
                  {stellaris.features.map((feature) => (
                    <li key={feature.title} className={`${glass} rounded-2xl p-6`}>
                      <h3 className="font-medium tracking-tight text-white">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.text}</p>
                    </li>
                  ))}
                </ul>

                <div className={`${glass} rounded-2xl border-dashed p-6`}>
                  <p className={`${label} text-violet-300/90`}>próximas missões</p>
                  <ul className="mt-5 space-y-4">
                    {stellaris.roadmap.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </QuoteProvider>
  );
}