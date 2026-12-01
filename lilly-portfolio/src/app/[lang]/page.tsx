import About from "@/components/About";
import Contact from "@/components/Contact";
import Cosmos from "@/components/Cosmos";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// A foto da NASA (seção Céu de hoje) é renovada a cada 6 horas.
export const revalidate = 21600;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "pt";
  const t = getDictionary(locale);

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Cosmos locale={locale} t={t} />
      <Contact />
    </>
  );
}
