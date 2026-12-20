import { forwardRef, useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SectionHeader, Icon } from "./ui";
import { projects, filters } from "../data";

const TiltCard = forwardRef(({ p, onOpen }, ref) => {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
    e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };
  const leave = () => { x.set(0.5); y.set(0.5); };

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={move}
      onMouseLeave={leave}
      onClick={() => onOpen(p)}
      className="card glow-card group cursor-pointer overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-800 [transform:translateZ(30px)]">
        <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-110 group-hover:saturate-150" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-tr from-lime-400/0 via-cyan-400/0 to-violet-500/0 mix-blend-overlay transition duration-500 group-hover:from-lime-400/20 group-hover:via-cyan-400/10 group-hover:to-violet-500/30" />
        {p.featured && <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink-950">Featured</span>}
        <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-lime-400 text-ink-950 opacity-0 scale-50 rotate-[-45deg] transition duration-300 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0">
          <Icon.Arrow width={16} height={16} />
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-lime-300">{p.name}</h3>
          <span className="text-xs text-mist-500">{p.subtitle}</span>
        </div>
        <p style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }} className="mt-3 text-sm leading-relaxed text-mist-300">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 4).map((t) => <span key={t} className="chip !text-[11px] !py-0.5">{t}</span>)}
          {p.tech.length > 4 && <span className="chip !text-[11px] !py-0.5">+{p.tech.length - 4}</span>}
        </div>
      </div>
    </motion.article>
  );
});

const ProjectModal = ({ p, onClose }) => {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        initial={{ y: 40, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="card w-full max-w-2xl overflow-hidden !bg-ink-900"
      >
        <div className="relative aspect-[16/8] bg-ink-800">
          <img src={p.image} alt="" className="h-full w-full object-cover object-top" />
          <button onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ink-950/80 text-white hover:bg-ink-950" aria-label="Close">
            <Icon.X />
          </button>
        </div>
        <div className="p-7">
          <p className="eyebrow mb-2">{p.subtitle}</p>
          <h3 className="font-display text-3xl font-semibold text-white">{p.name}</h3>
          <p className="mt-4 leading-relaxed text-mist-300">{p.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <a href={p.link} target="_blank" rel="noreferrer" className="btn-primary mt-7">
            Visit live site <Icon.Arrow width={16} height={16} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [tag, setTag] = useState("all");
  const [open, setOpen] = useState(null);
  const list = tag === "all" ? projects : projects.filter((p) => p.tags.includes(tag));

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader index="04" eyebrow="Projects" title="Things I've built.">
            Products I've designed and shipped end to end. Click any card for details.
          </SectionHeader>
          <div className="mb-12 md:mb-16 flex gap-1 rounded-full border border-white/10 bg-ink-900 p-1">
            {filters.map((f) => (
              <button key={f.id} onClick={() => setTag(f.id)} className={`relative rounded-full px-4 py-1.5 text-sm transition ${tag === f.id ? "text-ink-950" : "text-mist-300 hover:text-white"}`}>
                {tag === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-lime-400" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{f.name}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => <TiltCard key={p.name} p={p} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 text-center">
          <a href="https://github.com/Rohitchand-01" target="_blank" rel="noreferrer" className="btn-ghost">
            <Icon.GitHub /> More on GitHub
          </a>
        </div>
      </div>

      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
};

export default Projects;
