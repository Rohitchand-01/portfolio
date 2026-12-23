import { useState } from "react";
import { Section, SectionHead, Reveal } from "./ui";
import { skillGroups } from "../data";

const Skills = () => {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const match = (s) => s.toLowerCase().includes(query);
  const hits = query ? skillGroups.reduce((n, g) => n + g.skills.filter(match).length, 0) : 0;

  return (
    <Section id="skills">
      <SectionHead eyebrow="Skills" title={<>Tools I <span className="accent">reach for</span></>}>
        <span className="block">What I use day to day, grouped the way the work splits up. Type to find something.</span>
        <span className="relative mt-5 block">
          <label htmlFor="skill-search" className="sr-only">Filter skills</label>
          <input id="skill-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Docker, Next.js" className="field" />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[12px] text-faint" aria-live="polite">
            {query && (hits ? `${hits} found` : "none")}
          </span>
        </span>
      </SectionHead>

      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.id} delay={gi * 0.06}>
            <h3 className="border-t-2 border-ink pt-4 text-[15px] font-medium text-ink">{g.name}</h3>
            <ul className="mt-3">
              {g.skills.map((s) => {
                const hit = query && match(s);
                const dim = query && !hit;
                return (
                  <li key={s} className={`group flex items-center gap-2 border-b hair py-2 text-[15px] transition-all duration-200 ${hit ? "font-medium text-route" : dim ? "text-faint/40" : "hover:pl-1.5 hover:text-ink"}`}>
                    <span className={`h-1 w-1 shrink-0 transition-colors ${hit ? "bg-route" : "bg-line/20 group-hover:bg-route"}`} />{s}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
