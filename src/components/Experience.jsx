import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader, Reveal, glowMove } from "./ui";
import { experiences } from "../data";

const Experience = () => {
  const [activeId, setActiveId] = useState(experiences[0].id);
  const active = experiences.find((e) => e.id === activeId);
  const idx = experiences.findIndex((e) => e.id === activeId);

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeader index="02" eyebrow="Experience" title="Where I've shipped.">
          From frontend internships to founding a company and building AI execution pipelines — pick a role to see what I did there.
        </SectionHeader>

        <Reveal>
          <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
            {/* Timeline tabs */}
            <div role="tablist" aria-label="Roles" className="relative flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0">
              <div className="absolute left-[27px] top-6 bottom-6 hidden w-px bg-white/10 lg:block" aria-hidden />
              <motion.div
                className="absolute left-[27px] top-6 hidden w-px origin-top bg-gradient-to-b from-lime-400 via-cyan-400 to-violet-400 shadow-[0_0_10px_rgba(46,230,245,0.8)] lg:block"
                animate={{ height: `calc((100% - 3rem) * ${idx / (experiences.length - 1)})` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                aria-hidden
              />
              {experiences.map((e) => {
                const on = e.id === activeId;
                return (
                  <button
                    key={e.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActiveId(e.id)}
                    className={`relative flex shrink-0 items-center gap-4 rounded-xl px-4 py-3 text-left transition duration-300 ${on ? "bg-gradient-to-r from-lime-400/[0.10] to-transparent" : "hover:bg-white/[0.03] lg:hover:translate-x-1"}`}
                  >
                    <span className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition duration-300 ${on ? "border-lime-400 bg-ink-950 shadow-[0_0_14px_rgba(200,247,58,0.7)] scale-110" : "border-white/20 bg-ink-950"}`}>
                      <span className={`h-2 w-2 rounded-full transition ${on ? "bg-lime-400" : "bg-white/30"}`} />
                    </span>
                    <span>
                      <span className={`block text-sm font-medium whitespace-nowrap ${on ? "text-white" : "text-mist-300"}`}>{e.company}</span>
                      <span className="block font-mono text-[11px] text-mist-500 whitespace-nowrap">{e.period}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detail */}
            <div onMouseMove={glowMove} className="card glow-card relative min-h-[380px] overflow-hidden p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl font-semibold text-white">{active.role}</h3>
                      <p className="mt-1 text-gradient font-medium">{active.company}</p>
                    </div>
                    <div className="sm:text-right">
                      {active.current && (
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-lime-400/10 px-2.5 py-1 text-[11px] font-medium text-lime-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" /> Current
                        </span>
                      )}
                      <p className="font-mono text-xs text-mist-500">{active.period}</p>
                      <p className="font-mono text-xs text-mist-500">{active.type}</p>
                    </div>
                  </div>

                  <ul className="mt-8 space-y-4">
                    {active.points.map((p, i) => (
                      <motion.li
                        key={p}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 * i + 0.1 }}
                        className="group/pt flex gap-3 text-mist-300 leading-relaxed transition-colors hover:text-white"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gradient-to-br from-lime-400 to-cyan-400 transition group-hover/pt:rotate-[225deg] group-hover/pt:scale-150" />
                        {p}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {active.stack.map((s, i) => (
                      <motion.span key={s} className="chip" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.05 }} whileHover={{ y: -3 }}>{s}</motion.span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Experience;
