import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 24, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

/** Text that "decodes" from random glyphs when it scrolls into view or is hovered. */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/";
export const ScrambleText = ({ text, className = "", as: Tag = "span" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [out, setOut] = useState(text);
  const run = () => {
    let frame = 0;
    const total = text.length * 3;
    const id = setInterval(() => {
      frame++;
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " ? " " : i < frame / 3 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (frame >= total) clearInterval(id);
    }, 28);
  };
  useEffect(() => { if (inView) run(); /* eslint-disable-next-line */ }, [inView]);
  return <Tag ref={ref} className={className} onMouseEnter={run}>{out}</Tag>;
};

/** Splits a string title into words that rise in one by one. Non-string nodes animate as a block. */
export const WordReveal = ({ children, className = "" }) => {
  const parts = [];
  const walk = (node, gradient = false) => {
    if (typeof node === "string") node.split(/(\s+)/).forEach((w) => w && parts.push({ w, gradient }));
    else if (Array.isArray(node)) node.forEach((n) => walk(n, gradient));
    else if (node?.props) walk(node.props.children, gradient || /text-gradient/.test(node.props.className || ""));
  };
  walk(children);
  return (
    <motion.span className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} transition={{ staggerChildren: 0.06 }}>
      {parts.map((p, i) =>
        /^\s+$/.test(p.w) ? (
          " "
        ) : (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${p.gradient ? "text-gradient" : ""}`}
              variants={{ hidden: { y: "110%", rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
            >
              {p.w}
            </motion.span>
          </span>
        )
      )}
    </motion.span>
  );
};

/** Pulls its child toward the pointer — use on buttons and icons. */
export const Magnetic = ({ children, strength = 0.35, className = "" }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength });
  };
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={move}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={pos}
      transition={{ type: "spring", stiffness: 250, damping: 15, mass: 0.4 }}
    >
      {children}
    </motion.div>
  );
};

export const SectionHeader = ({ index, eyebrow, title, children }) => (
  <div className="mb-12 md:mb-16 max-w-2xl">
    <Reveal y={10}>
      <p className="eyebrow mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-lime-400 to-cyan-400" />
        <span className="text-mist-500">{index} /</span> <ScrambleText text={eyebrow.toUpperCase()} />
      </p>
    </Reveal>
    <h2 className="h2"><WordReveal>{title}</WordReveal></h2>
    {children && (
      <Reveal delay={0.2}>
        <p className="mt-5 text-mist-300 leading-relaxed">{children}</p>
      </Reveal>
    )}
  </div>
);

export const Counter = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

/** Sets --cx/--cy on the element so .glow-card can follow the pointer. */
export const glowMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
};

const base = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

export const Icon = {
  Arrow: (p) => (<svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>),
  Download: (p) => (<svg {...base} {...p}><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /></svg>),
  Mail: (p) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>),
  Calendar: (p) => (<svg {...base} {...p}><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4m8-4v4" /></svg>),
  Pin: (p) => (<svg {...base} {...p}><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg>),
  Search: (p) => (<svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>),
  Copy: (p) => (<svg {...base} {...p}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>),
  Check: (p) => (<svg {...base} {...p}><path d="m5 12 5 5L20 7" /></svg>),
  Menu: (p) => (<svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>),
  X: (p) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>),
  Cap: (p) => (<svg {...base} {...p}><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></svg>),
  Terminal: (p) => (<svg {...base} {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3m5 0h5" /></svg>),
  GitHub: (p) => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>),
  LinkedIn: (p) => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>),
  X_: (p) => (<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z" /></svg>),
  Peerlist: (p) => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 4h5.5a6 6 0 0 1 0 12H11v4H8V4Zm3 3v6h2.5a3 3 0 0 0 0-6H11Z" /></svg>),
};

export const socialIcon = (name) =>
  ({ GitHub: Icon.GitHub, LinkedIn: Icon.LinkedIn, X: Icon.X_, Peerlist: Icon.Peerlist }[name] || Icon.Arrow);
