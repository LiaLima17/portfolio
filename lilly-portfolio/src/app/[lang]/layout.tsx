import UfoFlyby from "@/components/UfoFlyby";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Intro from "@/components/Intro";
import { QuoteProvider } from "@/components/QuoteProvider";
import SpaceBackground from "@/components/SpaceBackground";
import SpaceControls from "@/components/SpaceControls";
import Stella from "@/components/Stella";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/I18nProvider";
import { site } from "@/lib/site";
import "../globals.css";

// Space Grotesk via Google Fonts (next/font faz o self-hosting no build).
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

/** Gera /pt e /en no build. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { "pt-BR": "/pt", en: "/en" },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: lang === "pt" ? "pt_BR" : "en_US",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#020208",
  colorScheme: "dark light",
};

/**
 * Roda antes da página aparecer:
 * - aplica o tema salvo (padrão: escuro), evitando o "piscar" do tema errado;
 * - mostra a entrada só na primeira visita da sessão (e nunca para quem prefere menos movimento).
 */
const bootScript = `(function(){var d=document.documentElement;try{d.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch(e){d.dataset.theme="dark"}try{if(sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="off"}sessionStorage.setItem("intro","1")}catch(e){d.dataset.intro="off"}})()`;

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    // suppressHydrationWarning: o script acima muda data-theme/data-intro antes do React assumir.
    <html lang={htmlLang[lang]} data-theme="dark" className={spaceGrotesk.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="bg-bg font-sans text-muted antialiased">
        <I18nProvider locale={lang} dictionary={t}>
          <QuoteProvider>
            <a
              href="#conteudo"
              className="sr-only z-[70] rounded-full bg-surface px-4 py-2 text-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              {t.a11y.skipToContent}
            </a>

            <Intro />

            {/* O céu animado só aparece no tema escuro (ver [data-dark-only] no globals.css). */}
            <div data-dark-only>
              <SpaceBackground />
            </div>

            <div data-observatory-hide className="relative z-10 flex min-h-screen flex-col">
              <Header />
              <main id="conteudo" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>

            <div data-dark-only>
              <SpaceControls />
            </div>
            <Stella />
            <CommandPalette />
            <UfoFlyby />
          </QuoteProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
