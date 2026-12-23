import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHead, Reveal, Arrow, ease } from "./ui";
import { experiences, education, profile } from "../data";

const rows = [
  ...experiences,
  { id: "edu", company: "IIIT Sonepat", role: education.degree, period: education.period, type: "Education", stack: [],
    points: ["Coordinated and led technical clubs and events, managing cross-functional teams to drive participation and ship projects"] },
];

/** Accordion: one role open at a time. */
const Experience = () => {
  const [open, setOpen] = useState(rows[0].id);
  return (
    <Section id="experience">
      <SectionHead eyebrow="Experience" title={<>Where I've <span className="accent">shipped</span></>}>
        Five engineering roles since 2025, a company I co-founded, and freelance AI evaluation work running alongside since 2022.
      </SectionHead>

      <Reveal as="ol" className="border-t hair">
        {rows.map((r) => {
          const on = open === r.id;
          return (
            <li key={r.id} className="border-b hair">
              <button onClick={() => setOpen(on ? null : r.id)} aria-expanded={on} aria-controls={`role-${r.id}`}
                className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-7 text-left lg:grid-cols-[200px_minmax(0,1fr)_minmax(0,1fr)_auto]">
                <span className="order-3 col-span-2 font-mono text-[13px] text-faint lg:order-none lg:col-span-1">{r.period.replace("—", "–")}</span>
                <span className={`text-[24px] font-light tracking-tight transition-colors lg:text-[28px] ${on ? "text-route" : "text-ink group-hover:text-route"}`}>
                  {r.company}
                  {r.current && <span className="ml-3 align-middle text-[12px] font-medium uppercase tracking-[0.12em] text-emerald-600">Current</span>}
                </span>
                <span className="order-4 col-span-2 text-[16px] text-muted lg:order-none lg:col-span-1">{r.role}</span>
                <span className={`relative grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 ${on ? "border-route bg-route text-white" : "hair text-ink group-hover:border-ink"}`} aria-hidden>
                  <span className="absolute h-[1.5px] w-3.5 bg-current" />
                  <span className={`absolute h-3.5 w-[1.5px] bg-current transition-transform duration-300 ${on ? "scale-y-0" : ""}`} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div id={`role-${r.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease }} className="overflow-hidden">
                    <div className="grid gap-8 pb-10 lg:grid-cols-[200px_minmax(0,1fr)_minmax(0,1fr)_40px] lg:gap-x-6">
                      <p className="hidden text-[14px] text-faint lg:block">{r.type}</p>
                      <ul className="space-y-3 lg:col-span-2">
                        {r.points.map((p, k) => (
                          <motion.li key={p} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + k * 0.06, ease }}
                            className="flex gap-4 leading-relaxed"><span className="mt-[13px] h-px w-4 shrink-0 bg-route" />{p}.</motion.li>
                        ))}
                        {r.stack.length > 0 && (
                          <li className="flex flex-wrap gap-2 pt-3">{r.stack.map((s) => <span key={s} className="pill">{s}</span>)}</li>
                        )}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </Reveal>
      <Reveal className="mt-10">
        <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-text group !px-0">Full résumé (PDF) <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
      </Reveal>
    </Section>
  );
};

export default Experience;
