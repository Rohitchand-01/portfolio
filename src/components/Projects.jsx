import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHead, Reveal, Arrow, ArrowRight, ease } from "./ui";
import { projects, profile } from "../data";

const github = profile.socials.find((s) => s.name === "GitHub")?.url;
const kind = (p) => (p.tags.includes("ai") ? "AI product" : p.tags.includes("fullstack") ? "Full stack" : "Frontend");

const Preview = ({ p, onClose }) => {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink/50 p-4 backdrop-blur-sm sm:p-10"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.article role="dialog" aria-label={`${p.name} details`} onClick={(e) => e.stopPropagation()}
        initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.45, ease }}
        className="w-full max-w-4xl overflow-hidden rounded-[6px] bg-paper shadow-2xl">
        <div className="bg-panel p-4 sm:p-8">
          <img src={p.image} alt={`${p.name} screenshot`} className="max-h-[56vh] w-full rounded-[4px] object-cover object-top shadow-xl" />
        </div>
        <div className="grid gap-6 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-8">
          <div>
            <p className="eyebrow">{kind(p)}</p>
            <h3 className="mt-2 text-[30px] font-light tracking-tight text-ink">{p.name} <span className="text-muted">· {p.subtitle}</span></h3>
            <p className="mt-3 max-w-xl">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="pill">{t}</li>)}</ul>
          </div>
          <div className="flex gap-2 sm:flex-col">
            <a href={p.link} target="_blank" rel="noreferrer" className="btn-primary">Visit site <Arrow /></a>
            <button onClick={onClose} className="btn-line">Close</button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

const Projects = () => {
  const [open, setOpen] = useState(null);
  return (
    <Section id="work">
      <SectionHead eyebrow="Selected work" title={<>Products I've <span className="accent">built</span></>}>
        A resource manager with a Chrome extension, a lead board with AI summaries, an AI cover-letter tool and more. Click any project for the details.
      </SectionHead>

      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((p, k) => (
          <Reveal key={p.name} delay={(k % 2) * 0.08}>
            <button onClick={() => setOpen(p)} className="group block w-full text-left" aria-label={`Open ${p.name} details`}>
              <div className="relative overflow-hidden rounded-[4px] bg-panel px-[9%] pt-[9%] transition-colors duration-500 group-hover:bg-route/[0.07]">
                <img src={p.image} alt="" loading="lazy"
                  className="aspect-[16/10] w-full translate-y-3 rounded-t-[4px] object-cover object-top shadow-[0_20px_40px_-20px_rgb(25_28_36/0.45)] transition-transform duration-700 ease-out group-hover:translate-y-0 group-hover:scale-[1.03]" />
                <span className="absolute right-4 top-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-paper text-ink opacity-0 shadow transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Arrow />
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 border-b hair pb-6 pt-6">
                <div>
                  <p className="eyebrow !text-[12px]">{kind(p)} · {p.tech.slice(0, 2).join(", ")}</p>
                  <h3 className="mt-2 text-[26px] font-light tracking-tight text-ink transition-colors group-hover:text-route">{p.name}</h3>
                  <p className="mt-1 text-[16px]">{p.subtitle}</p>
                </div>
                <ArrowRight className="mt-9 shrink-0 text-faint transition-all group-hover:translate-x-1 group-hover:text-route" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {github && (
        <Reveal className="mt-14 text-center">
          <a href={github} target="_blank" rel="noreferrer" className="btn-text group">More on GitHub <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
        </Reveal>
      )}
      <AnimatePresence>{open && <Preview p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  );
};

export default Projects;
