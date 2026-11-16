import About from "@/components/About";
import Contact from "@/components/Contact";
import Cosmos from "@/components/Cosmos";
import Esports from "@/components/Esports";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MissionHud from "@/components/MissionHud";
import Projects from "@/components/Projects";
import { QuoteProvider } from "@/components/QuoteProvider";
import Skills from "@/components/Skills";
import SpaceBackground from "@/components/SpaceBackground";
import SpaceControls from "@/components/SpaceControls";
import Stella from "@/components/Stella";

export default function Home() {
  return (
    <QuoteProvider>
      <SpaceBackground />

      <div data-observatory-hide className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Esports />
          <Cosmos />
          <Contact />
        </main>
        <Footer />
      </div>

      <MissionHud />
      <SpaceControls />
      <Stella />
    </QuoteProvider>
  );
}
