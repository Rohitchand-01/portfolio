import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, animate, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ease, ArrowRight, Arrow } from "./ui";
import { profile, projects, clients } from "../data";

const showcase = projects.slice(0, 3);
const host = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const heroStats = [
  { value: 90, suffix: "%+", label: "benchmark tasks accepted" },
  { value: 6, suffix: "+", label: "AI labs and data platforms" },
  { value: 5, suffix: "", label: "engineering roles since 2025" },
];

const Count = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.5, delay: 0.4, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref} className="tabular-nums">{n}{suffix}</span>;
};

const DelhiTime = () => {
  const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const i = setInterval(() => setT(fmt()), 30000); return () => clearInterval(i); }, []);
  return <span className="tabular-nums">{t} IST</span>;
};

/** Browser frame that cycles through projects; pauses while hovered. Cards drift with the pointer. */
const Showcase = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const p = showcase[i];
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % showcase.length), 4500);
    return () => clearTimeout(t);
  }, [i, paused]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 }), sy = useSpring(my, { stiffness: 120, damping: 20 });
  const near = { x: useTransform(sx, (v) => v * 14), y: useTransform(sy, (v) => v * 14) };
  const far = { x: useTransform(sx, (v) => v * -8), y: useTransform(sy, (v) => v * -8) };
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div className="relative mx-auto w-full max-w-[600px] pb-12 pt-10 sm:pb-16 lg:pb-20"
      onMouseMove={onMove} onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); mx.set(0); my.set(0); }}>
      <motion.div style={far} className="overflow-hidden rounded-[6px] border border-line/15 bg-[#0f1117] shadow-[0_40px_80px_-30px_rgb(25_28_36/0.45)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span className="flex gap-1.5">{[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/20" />)}</span>
          <AnimatePresence mode="wait">
            <motion.span key={p.link} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }}
              className="truncate rounded-[3px] bg-white/[0.08] px-3 py-1 font-mono text-[12px] text-white/70">{host(p.link)}</motion.span>
          </AnimatePresence>
        </div>
        <div className="relative aspect-[16/10] bg-[#0f1117]">
          <AnimatePresence initial={false}>
            <motion.img key={p.name} src={p.image} alt={`${p.name} screenshot`}
              initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }}
              className="absolute inset-0 h-full w-full object-cover object-top" />
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.a style={near} href={p.link} target="_blank" rel="noreferrer"
        className="absolute right-0 top-0 inline-flex items-center gap-2 rounded-[4px] border hair bg-paper px-3.5 py-2 text-[13px] text-ink shadow-lg transition-colors hover:border-route/40 sm:-right-4">
        <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative h-2 w-2 rounded-full bg-emerald-500" /></span>
        Live · {host(p.link)}
      </motion.a>

      <motion.div style={near} className="absolute bottom-0 left-0 hidden w-[260px] rounded-[4px] sm:block border hair bg-paper p-5 shadow-[0_24px_48px_-20px_rgb(25_28_36/0.3)] sm:-left-6">
        <p className="eyebrow !text-[11px]">Built with</p>
        <AnimatePresence mode="wait">
          <motion.div key={p.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
            <ul className="mt-3 space-y-1.5">
              {p.tech.slice(0, 3).map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[14px] text-ink">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--route))" strokeWidth="2.5" aria-hidden><path d="m5 12 5 5 9-10" /></svg>{t}
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t hair pt-3 text-[14px]">
              <p className="text-muted">{p.name} · {p.subtitle}</p>
              <a href="#work" className="mt-0.5 inline-flex items-center gap-1 text-route hover:underline">See the project <ArrowRight /></a>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="absolute bottom-3 right-0 flex gap-2 lg:bottom-6" role="tablist" aria-label="Showcased project">
        {showcase.map((s, k) => (
          <button key={s.name} role="tab" aria-selected={k === i} aria-label={s.name} onClick={() => setI(k)} className="grid h-8 w-8 place-items-center">
            <span className={`block h-1.5 transition-all duration-300 ${k === i ? "w-6 bg-route" : "w-1.5 bg-line/25 hover:bg-line/50"}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

const rise = (d) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } });

const Hero = () => (
  <>
    <section id="top" className="pt-[72px]">
      <div className="wrap grid items-center gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:pb-28 lg:pt-24">
        <div>
          <motion.p {...rise(0)} className="eyebrow flex items-center gap-2.5"><span className="h-2 w-2 bg-route" />Open to software engineering roles</motion.p>
          <motion.h1 {...rise(0.08)} className="display mt-7 text-[42px] sm:text-[54px] xl:text-[60px]">
            I build web products and AI systems, and write the tests <span className="accent">AI agents take.</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-7 max-w-[34rem] text-[19px] leading-relaxed">
            Software engineer and co-founder of Outlynk. I work across React, Next.js, Node.js and Python, and write Terminal-Bench and SWE-bench tasks for teams like Anthropic and Snorkel.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-10 flex flex-wrap items-center gap-4">
            <a href={profile.calendar} target="_blank" rel="noreferrer" className="btn-primary">Book a call</a>
            <a href="#work" className="btn-text group">See my work <ArrowRight className="transition-transform group-hover:translate-x-1" /></a>
          </motion.div>
          <motion.p {...rise(0.28)} className="mt-4 text-[14px] text-faint">Delhi, India · <DelhiTime /> · Open to remote</motion.p>

          <motion.dl {...rise(0.34)} className="mt-12 grid max-w-lg grid-cols-3 border-t hair pt-7">
            {heroStats.map((s, k) => (
              <div key={s.label} className={`group ${k ? "border-l hair pl-5" : "pr-5"}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[34px] font-light tracking-tight text-ink transition-colors group-hover:text-route sm:text-[40px]"><Count value={s.value} suffix={s.suffix} /></dd>
                <dd className="mt-1 text-[14px] leading-snug">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease }}>
          <Showcase />
        </motion.div>
      </div>
    </section>

    <div className="border-t hair">
      <div className="wrap flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:gap-12">
        <p className="eyebrow shrink-0">Worked with</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 xl:gap-x-10">
          {clients.map((c, k) => (
            <motion.li key={c} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.05 * k }}
              className="text-[19px] font-medium tracking-tight text-ink/70 transition-colors hover:text-route">{c}</motion.li>
          ))}
        </ul>
        <a href="#evaluation" className="inline-flex shrink-0 items-center gap-1 text-[14px] text-muted hover:text-route lg:ml-auto">What I do for them <Arrow /></a>
      </div>
    </div>
  </>
);

export default Hero;
