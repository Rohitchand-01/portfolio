import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader, Reveal, Icon, glowMove } from "./ui";
import { skillGroups } from "../data";

const MarqueeRow = ({ items, reverse }) => (
  <div className="marquee-mask overflow-hidden py-2">
    <div className={`flex w-max gap-3 ${reverse ? "animate-marquee-rev" : "animate-marquee"} hover:[animation-play-state:paused]`}>
      {[...items, ...items].map((s, i) => (
        <span key={i} className="whitespace-nowrap rounded-xl border border-white/[0.07] bg-ink-900/80 px-5 py-2.5 font-display text-sm text-mist-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:text-white hover:shadow-[0_8px_30px_-10px_rgba(46,230,245,0.6)]">
          <span className="mr-2 text-lime-400">✦</span>{s}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const [group, setGroup] = useState("all");
  const [q, setQ] = useState("");

  const shown = useMemo(() => (group === "all" ? skillGroups : skillGroups.filter((g) => g.id === group)), [group]);
  const query = q.trim().toLowerCase();
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeader index="05" eyebrow="Skills" title="My toolkit.">
          {total}+ tools and practices I use to take products from Figma to production. Filter by area or search for a technology.
        </SectionHeader>

        <Reveal className="mb-12 -mx-5 md:mx-0">
          <MarqueeRow items={skillGroups[0].skills} />
          <MarqueeRow items={[...skillGroups[1].skills, ...skillGroups[3].skills]} reverse />
        </Reveal>

        <Reveal>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {[{ id: "all", name: "All" }, ...skillGroups].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGroup(g.id)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${group === g.id ? "border-lime-400 bg-lime-400/10 text-lime-300 shadow-[0_0_20px_-6px_rgba(200,247,58,0.7)]" : "border-white/10 text-mist-300 hover:border-white/30 hover:-translate-y-0.5"}`}
                >
                  {g.name}
                </button>
              ))}
            </div>
            <label className="relative md:w-64">
              <Icon.Search width={16} height={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search skills… (e.g. docker)"
                className="w-full rounded-full border border-white/10 bg-ink-900 py-2 pl-10 pr-4 text-sm text-white placeholder:text-mist-500 outline-none focus:border-lime-400/60"
                aria-label="Search skills"
              />
            </label>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {shown.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.05} className={group !== "all" || g.id === "dev" ? "md:col-span-2" : ""}>
              <div onMouseMove={glowMove} className="card glow-card h-full p-7">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-white">{g.name}</h3>
                  <span className="font-mono text-xs text-mist-500">{String(g.skills.length).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s, i) => {
                    const hit = query && s.toLowerCase().includes(query);
                    const dim = query && !hit;
                    return (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.02 }}
                        whileHover={{ y: -4, scale: 1.06 }}
                        className={`cursor-default rounded-lg border px-3 py-1.5 text-sm transition-colors duration-200 ${
                          hit
                            ? "border-lime-400 bg-lime-400 text-ink-950 shadow-[0_0_20px_-4px_rgba(182,243,74,0.7)]"
                            : dim
                            ? "border-white/5 text-mist-500/40"
                            : "border-white/10 bg-white/[0.02] text-mist-100 hover:border-lime-400/50 hover:text-lime-300"
                        }`}
                      >
                        {s}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
