import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeader, Reveal, glowMove, Icon } from "./ui";
import { benchmarks, clients } from "../data";

/** A mini "benchmark run" that plays when scrolled into view. */
const RunLog = ({ command }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const steps = [
    ["$ " + command, "text-white"],
    ["▸ building docker image… done (12.4s)", "text-mist-500"],
    ["▸ running agent in sandbox…", "text-mist-500"],
    ["▸ verifying with test harness", "text-mist-500"],
    ["  ✓ 18 passed  ✗ 0 failed", "text-lime-300"],
    ["✔ task accepted", "text-lime-400"],
  ];
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setN((v) => (v >= steps.length ? v : v + 1)), 450);
    return () => clearInterval(t);
  }, [inView, steps.length]);
  return (
    <div ref={ref} className="mt-6 rounded-xl border border-white/[0.06] bg-ink-950/80 p-4 font-mono text-[11.5px] leading-6 min-h-[172px]">
      {steps.slice(0, n).map(([t, c]) => <div key={t} className={c}>{t}</div>)}
      {n < steps.length && <span className="inline-block h-3.5 w-2 translate-y-0.5 bg-lime-400 animate-blink" />}
    </div>
  );
};

const Benchmarks = () => (
  <section id="benchmarks" className="relative py-24 md:py-32">
    <div className="absolute inset-x-0 top-1/3 -z-10 h-[400px] bg-violet-500/[0.04] blur-[100px]" aria-hidden />
    <div className="container-x">
      <SectionHeader index="03" eyebrow="AI Benchmarking" title={<>I write the tasks that <span className="text-gradient">test AI agents.</span></>}>
        Since 2022 I've authored high-difficulty tasks for agentic coding benchmarks and delivered LLM evaluation work for 6+ AI labs and data platforms — with a 90%+ acceptance rate.
      </SectionHeader>

      <div className="grid gap-5 md:grid-cols-2">
        {benchmarks.map((b, i) => (
          <Reveal key={b.id} delay={i * 0.1}>
            <div onMouseMove={glowMove} className="card glow-card group h-full p-7 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-lime-400/20 to-cyan-400/10 text-lime-300 transition duration-700 group-hover:rotate-[360deg] group-hover:shadow-[0_0_24px_-4px_rgba(200,247,58,0.6)]"><Icon.Terminal width={20} height={20} /></span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{b.name}</h3>
                    <p className="text-sm text-mist-500">{b.tagline}</p>
                  </div>
                </div>
                <div className="hidden sm:flex gap-1.5">
                  {b.versions.map((v, vi) => <motion.span key={v} initial={{ opacity: 0, y: -6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + vi * 0.1 }} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-cyan-300">{v}</motion.span>)}
                </div>
              </div>
              <ul className="mt-6 space-y-3">
                {b.points.map((p, pi) => (
                  <motion.li key={p} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + pi * 0.1 }} className="flex gap-3 text-sm text-mist-300 leading-relaxed transition-colors hover:text-white">
                    <Icon.Check width={16} height={16} className="mt-0.5 shrink-0 text-lime-400" />
                    {p}
                  </motion.li>
                ))}
              </ul>
              <RunLog command={b.command} />
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Freelance clients include</p>
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
            {[...clients, ...clients, ...clients, ...clients].map((c, i) => (
              <span key={i} className="rounded-full border border-white/10 bg-white/[0.02] px-6 py-3 font-display text-lg text-mist-300 whitespace-nowrap transition duration-300 hover:scale-105 hover:border-lime-400/40 hover:bg-lime-400/[0.06] hover:text-white">
                {c}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Benchmarks;
