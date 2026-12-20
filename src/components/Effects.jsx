import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";

/* ---------------- Preloader ---------------- */
export const Preloader = ({ onDone }) => {
  const [n, setN] = useState(0);
  const [show, setShow] = useState(true);
  useEffect(() => {
    const start = performance.now();
    const dur = 1300;
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { setShow(false); onDone?.(); }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="relative grid h-20 w-20 place-items-center rounded-2xl font-mono text-2xl font-bold text-ink-950"
            style={{ background: "linear-gradient(135deg,#c8f73a,#2ee6f5,#a78bfa)" }}>
            RC
            <span className="absolute -inset-3 rounded-3xl border border-white/10 animate-spin-slow" style={{ borderTopColor: "#c8f73a" }} />
          </motion.div>
          <div className="mt-10 h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-lime-400 via-cyan-400 to-violet-400" style={{ width: `${n}%` }} />
          </div>
          <p className="mt-4 font-mono text-xs tracking-[0.3em] text-mist-500">LOADING · {String(n).padStart(3, "0")}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Custom cursor (fine pointers only) ---------------- */
// Moves the DOM directly (no React re-renders per mouse move) so it stays in sync with the pointer.
export const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    document.body.classList.add("has-cursor");
    let tx = -100, ty = -100, rx = -100, ry = -100, raf = 0, hovering = false, visible = false;
    const SEL = "a, button, [role=tab], input, textarea, article, label";

    const loop = () => {
      // Fast catch-up: the ring reaches the pointer in a few frames
      rx += (tx - rx) * 0.45;
      ry += (ty - ry) * 0.45;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(tx - rx) + Math.abs(ty - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      if (!visible) { visible = true; rx = tx; ry = ty; dot.style.opacity = ring.style.opacity = "1"; }
      if (!raf) raf = requestAnimationFrame(loop);
      const h = !!e.target.closest?.(SEL);
      if (h !== hovering) { hovering = h; ring.dataset.hover = h ? "1" : ""; }
    };
    const down = () => (ring.dataset.down = "1");
    const up = () => (ring.dataset.down = "");
    const leave = () => { visible = false; dot.style.opacity = ring.style.opacity = "0"; };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[91] opacity-0 will-change-transform">
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-lime-300" />
      </div>
      <div ref={ringRef} className="cursor-ring pointer-events-none fixed left-0 top-0 z-[90] opacity-0 will-change-transform">
        <div className="cursor-ring-inner" />
      </div>
    </>
  );
};

/* ---------------- Interactive particle constellation ---------------- */
export const ParticleField = ({ className = "" }) => {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf, particles;
    const mouse = { x: -9999, y: -9999 };
    const colors = ["200,247,58", "46,230,245", "167,139,250"];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const init = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((w * h) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        c: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) { p.x += (dx / dist) * 1.2; p.y += (dy / dist) * 1.2; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},0.8)`;
        ctx.fill();
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            ctx.strokeStyle = `rgba(${a.c},${(1 - d / 110) * 0.18})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const a = particles[i];
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 170) {
          ctx.strokeStyle = `rgba(46,230,245,${(1 - md / 170) * 0.45})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    // Only animate while visible
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });

    init();
    io.observe(canvas);
    window.addEventListener("resize", init);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", init);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden />;
};

/* ---------------- Back-to-top with progress ring ---------------- */
export const BackToTop = () => {
  const { scrollYProgress } = useScroll();
  const [p, setP] = useState(0);
  useEffect(() => scrollYProgress.onChange(setP), [scrollYProgress]);
  const C = 2 * Math.PI * 20;
  return (
    <AnimatePresence>
      {p > 0.08 && (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink-900/90 text-lime-300 backdrop-blur border border-white/10"
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20" fill="none" stroke="url(#btt)" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - p)} strokeLinecap="round" />
            <defs><linearGradient id="btt"><stop offset="0" stopColor="#c8f73a" /><stop offset="1" stopColor="#a78bfa" /></linearGradient></defs>
          </svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
        </motion.a>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Aurora background blobs ---------------- */
export const Aurora = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
    <div className="absolute -top-[20%] left-[10%] h-[50vw] w-[50vw] rounded-full bg-lime-400/[0.07] blur-[120px] animate-aurora" />
    <div className="absolute top-[30%] -right-[10%] h-[45vw] w-[45vw] rounded-full bg-violet-500/[0.08] blur-[120px] animate-aurora [animation-delay:-6s]" />
    <div className="absolute -bottom-[20%] left-[30%] h-[40vw] w-[40vw] rounded-full bg-cyan-400/[0.06] blur-[120px] animate-aurora [animation-delay:-12s]" />
  </div>
);
