import { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Benchmarks from "./components/Benchmarks";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import SEO from "./components/SEO";
import { Preloader, Cursor, BackToTop, Aurora } from "./components/Effects";

function App() {
  const [palette, setPalette] = useState(false);
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  const spotRef = useRef(null);

  // Page-wide cursor spotlight
  useEffect(() => {
    // Update only the spotlight layer (not :root) so the page doesn't restyle on every move
    const el = spotRef.current;
    let raf = 0, x = 0, y = 0;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        raf = 0;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <SEO />
      <Preloader onDone={done} />
      <Aurora />
      <div ref={spotRef} className="pointer-events-none fixed inset-0 z-0 spotlight" aria-hidden />
      <div className="pointer-events-none fixed inset-0 z-[80] grain" aria-hidden />
      <Navbar onOpenPalette={() => setPalette(true)} />
      <main className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Experience />
        <Benchmarks />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CommandPalette open={palette} setOpen={setPalette} />
      <Cursor />
    </>
  );
}

export default App;
