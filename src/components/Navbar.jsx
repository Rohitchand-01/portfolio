import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Icon } from "./ui";
import { profile } from "../data";

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "benchmarks", label: "AI Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Navbar = ({ onOpenPalette }) => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-lime-400 via-cyan-400 to-violet-400 shadow-[0_0_12px_rgba(46,230,245,0.8)]" />
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`container-x mt-3 flex h-14 items-center justify-between rounded-full transition-all duration-300 ${
          scrolled ? "border border-white/10 bg-ink-900/70 backdrop-blur-xl shadow-lg shadow-black/30" : "border border-transparent"
        }`}
        aria-label="Main"
      >
        <a href="#top" className="group flex items-center gap-2.5 font-display font-semibold text-white">
          <motion.span
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="grid h-8 w-8 place-items-center rounded-lg font-mono text-sm font-bold text-ink-950 shadow-[0_0_20px_-4px_rgba(200,247,58,0.6)]"
            style={{ background: "linear-gradient(135deg,#c8f73a,#2ee6f5 60%,#a78bfa)" }}
          >
            RC
          </motion.span>
          <span className="hidden sm:inline transition-colors group-hover:text-lime-300">Rohit Chand</span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === s.id ? "text-white" : "text-mist-500 hover:text-mist-100"}`}>
                {active === s.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={onOpenPalette} className="hidden md:flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-mist-500 hover:text-mist-100 hover:border-white/25 transition" aria-label="Open command palette">
            <Icon.Search width={14} height={14} /> Search
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px]">Ctrl K</kbd>
          </button>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary !py-1.5 !px-4">
            Resume
          </a>
          <button className="lg:hidden p-2 text-mist-100" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            {open ? <Icon.X /> : <Icon.Menu />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="container-x lg:hidden"
          >
            <div className="card mt-2 p-2">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-mist-100 hover:bg-white/5">
                  {s.label}
                </a>
              ))}
              <button onClick={() => { setOpen(false); onOpenPalette(); }} className="w-full text-left rounded-xl px-4 py-3 text-mist-500 hover:bg-white/5">
                Command palette…
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
