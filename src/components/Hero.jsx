import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import Terminal from "./Terminal";
import { ParticleField } from "./Effects";
import { Icon, Magnetic, socialIcon } from "./ui";
import { profile } from "../data";

const RoleCycler = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/** Each letter rises in on load and bounces when hovered. */
const BouncyText = ({ text, delay = 0 }) => (
  <span aria-label={text} className="inline-block">
    {text.split("").map((c, i) => (
      <motion.span
        key={i}
        aria-hidden
        className="inline-block"
        initial={{ y: 60, opacity: 0, rotateX: -90 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }}
        transition={{ delay: delay + i * 0.04, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ y: -12, color: "#c8f73a", transition: { type: "spring", stiffness: 500, damping: 10 } }}
      >
        {c === " " ? "\u00A0" : c}
      </motion.span>
    ))}
  </span>
);

const floating = [
  { label: "React", cls: "-left-6 top-10", c: "text-cyan-300", d: 0 },
  { label: "Docker", cls: "-right-5 top-24", c: "text-lime-300", d: 1.2 },
  { label: "Next.js", cls: "-left-8 bottom-24", c: "text-violet-300", d: 2.1 },
  { label: "Python", cls: "-right-7 bottom-10", c: "text-rose-300", d: 0.6 },
];

const fade = (d) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.21, 0.47, 0.32, 0.98] } });

const Hero = ({ ready = true }) => {
  // Parallax tilt for the terminal following the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-8, 8]), { stiffness: 120, damping: 20 });
  const rotX = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 120, damping: 20 });
  const onMove = (e) => {
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  if (!ready) return <section id="top" className="min-h-screen" />;

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <div className="absolute inset-0 opacity-70"><ParticleField /></div>
      <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-lime-400/10 blur-[120px] animate-aurora" aria-hidden />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.div {...fade(0)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime-400/25 bg-lime-400/[0.06] px-3 py-1.5 text-xs text-lime-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
            </span>
            Co-Founder @ Outlynk · Open to opportunities
          </motion.div>

          <h1 className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white" style={{ perspective: 600 }}>
            <BouncyText text="Hi, I'm Rohit." delay={0.1} />
            <br />
            <motion.span {...fade(0.7)} className="inline-block"><RoleCycler /></motion.span>
          </h1>

          <motion.p {...fade(0.85)} className="mt-7 max-w-xl text-base md:text-lg leading-relaxed text-mist-300">
            I build scalable web apps and AI-powered backend systems with React, Next.js, Node.js and Python — and I write the hard tasks that benchmark AI coding agents on{" "}
            <span className="relative whitespace-nowrap text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gradient-to-r after:from-lime-400 after:to-cyan-400">Terminal-Bench</span> and{" "}
            <span className="relative whitespace-nowrap text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gradient-to-r after:from-cyan-400 after:to-violet-400">SWE-bench</span>.
          </motion.p>

          <motion.div {...fade(1)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="btn-primary !px-6 !py-3 group">
                View my work <Icon.Arrow width={16} height={16} className="transition group-hover:rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download className="btn-ghost !px-6 !py-3 group">
                <Icon.Download width={16} height={16} className="transition group-hover:translate-y-0.5" /> Download CV
              </a>
            </Magnetic>
          </motion.div>

          <motion.div {...fade(1.15)} className="mt-10 flex flex-wrap items-center gap-5 text-sm text-mist-500">
            <span className="inline-flex items-center gap-1.5"><Icon.Pin width={15} height={15} /> {profile.location}</span>
            <span className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-1">
              {profile.socials.map((s, i) => {
                const I = socialIcon(s.name);
                return (
                  <Magnetic key={s.name} strength={0.5}>
                    <motion.a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2 + i * 0.08, type: "spring" }}
                      whileHover={{ rotate: -10, scale: 1.15 }}
                      className="grid h-10 w-10 place-items-center rounded-full border border-transparent text-mist-300 transition-colors hover:border-white/10 hover:bg-white/5 hover:text-lime-300"
                    >
                      <I />
                    </motion.a>
                  </Magnetic>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1200 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-lime-400/20 via-cyan-400/10 to-violet-500/20 blur-3xl" aria-hidden />
          <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative">
            <Terminal />
            {floating.map((f) => (
              <motion.span
                key={f.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{ opacity: { delay: 1.3 }, scale: { delay: 1.3, type: "spring" }, y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: f.d } }}
                className={`absolute ${f.cls} hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-900/90 px-3 py-1.5 font-mono text-[11px] ${f.c} shadow-xl shadow-black/40 backdrop-blur`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" /> {f.label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-mist-500 hover:text-mist-100"
      >
        Scroll
        <span className="relative h-10 w-6 rounded-full border border-white/20">
          <motion.span className="absolute left-[9px] top-2 h-2 w-1 rounded-full bg-lime-400" animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </span>
      </motion.a>
    </section>
  );
};

export default Hero;
