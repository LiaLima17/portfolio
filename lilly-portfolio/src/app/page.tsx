import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { QuoteProvider } from "@/components/QuoteProvider";
import SpaceBackground from "@/components/SpaceBackground";

export default function Home() {
  return (
    <QuoteProvider>
      <SpaceBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </QuoteProvider>
  );
}
