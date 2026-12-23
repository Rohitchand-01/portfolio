import { Section, SectionHead, Reveal, Icon } from "./ui";
import { benchmarks } from "../data";

const columns = [
  { icon: "terminal", ...benchmarks[0] },
  { icon: "bug", ...benchmarks[1] },
  {
    icon: "scale", id: "llm", name: "LLM evaluation", tagline: "Prompts, ratings and data",
    versions: ["Prompt engineering", "Annotation"],
    points: [
      "Evaluated model responses for correctness, reasoning and instruction-following",
      "Wrote and refined prompts to probe where models fail",
      "Annotated and reviewed training and evaluation data for AI labs and data platforms",
    ],
  },
];

const Benchmarks = () => (
  <Section id="evaluation" className="bg-panel/50">
    <SectionHead eyebrow="AI evaluation" title={<>Tasks frontier labs <span className="accent">accept</span></>}>
      Since 2022 I've freelanced as an AI specialist, writing the hard tasks agentic coding benchmarks are made of. More than 90% of the tasks I deliver in bulk are accepted.
    </SectionHead>

    <div className="grid gap-12 md:grid-cols-3 md:gap-8">
      {columns.map((c, k) => (
        <Reveal key={c.id} delay={k * 0.1}>
          <article className="group relative h-full pt-8">
            <span className="absolute left-0 top-0 h-px w-full bg-line/15" aria-hidden />
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-route transition-all duration-500 group-hover:w-full" aria-hidden />
            <Icon name={c.icon} className="text-route transition-transform duration-300 group-hover:-translate-y-1" />
            <h3 className="mt-6 text-[26px] font-light leading-tight tracking-tight text-ink">{c.name}</h3>
            <p className="mt-1 text-[14px] text-faint">{c.tagline}</p>
            <ul className="mt-5 space-y-3 text-[16px] leading-relaxed">
              {c.points.map((p) => <li key={p}>{p}.</li>)}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">{c.versions.map((v) => <li key={v} className="pill bg-paper">{v}</li>)}</ul>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Benchmarks;
