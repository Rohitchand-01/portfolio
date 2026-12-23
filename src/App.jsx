import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Benchmarks from "./components/Benchmarks";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import SEO from "./components/SEO";

function App() {
  const [palette, setPalette] = useState(false);
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <SEO />
      <Header onOpenPalette={() => setPalette(true)} />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Benchmarks />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} setOpen={setPalette} />
    </>
  );
}

export default App;
