import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { profile } from "../data";

export const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "evaluation", label: "AI Evaluation" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** Monogram: "rc" set like a terminal prompt, with a blinking blue cursor. */
export const Mark = ({ className = "" }) => (
  <span className={`relative grid place-items-center rounded-[4px] bg-ink font-mono text-[12px] font-medium leading-none text-white transition-colors duration-300 group-hover:bg-route ${className}`} aria-hidden>
    <span className="flex items-end">rc<span className="ml-px h-[2px] w-[6px] animate-pulse bg-route transition-colors group-hover:bg-white" /></span>
  </span>
);

const useActive = () => {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
};

const Header = ({ onOpenPalette }) => {
  const active = useActive();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  useEffect(() => scrollY.onChange((v) => { setScrolled(v > 8); setAtTop(v < 400); }), [scrollY]);
  const current = atTop ? null : active;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b hair bg-paper/85 backdrop-blur-md" : "bg-paper"}`}>
      <motion.span className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-route" style={{ scaleX: scrollYProgress }} aria-hidden />
      <nav className="flex h-[72px] w-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 xl:px-14" aria-label="Main">
        <a href="#top" className="group flex items-center gap-3 text-ink" aria-label={`${profile.name}, home`}>
          <Mark className="h-7 w-7" />
          <span className="text-[16px] font-medium tracking-tight">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-9">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={`relative py-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors hover:text-ink ${current === s.id ? "text-ink" : "text-muted"}`}>
                {s.label}
                {current === s.id && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 bg-route" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={onOpenPalette} className="hidden h-10 items-center gap-2 rounded-[3px] border hair px-3 text-[13px] text-muted transition hover:border-line/30 hover:text-ink md:inline-flex" aria-label="Open quick navigation">
            Search <kbd className="font-mono text-[11px] text-faint">Ctrl K</kbd>
          </button>
          <a href={profile.calendar} target="_blank" rel="noreferrer" className="btn-primary hidden !min-h-[44px] !px-5 sm:inline-flex">Book a call</a>
          <button onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center lg:hidden" aria-label="Menu" aria-expanded={open}>
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t hair bg-paper lg:hidden">
            {sections.map((s) => (
              <li key={s.id} className="wrap">
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className="flex min-h-[52px] items-center border-b hair text-[14px] font-medium uppercase tracking-[0.12em] text-ink">{s.label}</a>
              </li>
            ))}
            <li className="wrap py-4"><a href={profile.calendar} target="_blank" rel="noreferrer" className="btn-primary w-full">Book a call</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
