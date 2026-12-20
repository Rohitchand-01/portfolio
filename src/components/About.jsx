import { Reveal, SectionHeader, Counter, glowMove, Icon } from "./ui";
import { profile, stats, education, highlights } from "../data";
import portrait from "../assets/my-notion-face-portrait.png";

const About = () => (
  <section id="about" className="relative py-24 md:py-32">
    <div className="container-x">
      <SectionHeader index="01" eyebrow="About" title={<>Engineer across the stack, <span className="text-gradient">obsessed with reliability.</span></>} />

      <div className="grid gap-5 md:grid-cols-6">
        {/* Summary */}
        <Reveal className="md:col-span-4">
          <div onMouseMove={glowMove} className="card glow-card h-full p-7 md:p-9">
            <p className="text-lg leading-relaxed text-mist-100">{profile.summary}</p>
            <p className="mt-5 leading-relaxed text-mist-300">
              Comfortable working across frontend, backend and infrastructure in fast-paced environments — from pixel-perfect Figma handoffs to Docker-based execution pipelines and automated testing frameworks.
            </p>
          </div>
        </Reveal>

        {/* Portrait */}
        <Reveal delay={0.1} className="md:col-span-2">
          <div onMouseMove={glowMove} className="card glow-card group flex h-full flex-col items-center justify-center p-7">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-lime-400/40 via-cyan-400/30 to-violet-500/40 blur-2xl transition duration-500 group-hover:blur-3xl" />
              <div className="absolute -inset-1.5 rounded-full animate-spin-slow" style={{ background: "conic-gradient(from 0deg,#c8f73a,#2ee6f5,#a78bfa,#f472b6,#c8f73a)" }} />
              <img src={portrait} alt="Illustrated portrait of Rohit Chand" className="relative h-36 w-36 rounded-full bg-white object-cover ring-4 ring-ink-900 transition duration-500 group-hover:scale-110 group-hover:-rotate-6" />
            </div>
            <p className="mt-5 font-display text-lg text-white">{profile.name}</p>
            <p className="text-sm text-mist-500">{profile.role} · {profile.location}</p>
          </div>
        </Reveal>

        {/* Stats */}
        <div className="md:col-span-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.05 * i}>
            <div onMouseMove={glowMove} className="card glow-card h-full p-6">
              <p className="font-display text-4xl md:text-5xl font-semibold text-gradient">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-mist-500">{s.label}</p>
            </div>
          </Reveal>
        ))}
        </div>

        {/* Education */}
        <Reveal className="md:col-span-3">
          <div onMouseMove={glowMove} className="card glow-card group flex h-full gap-5 p-7">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-400 transition duration-500 group-hover:rotate-12 group-hover:scale-110">
              <Icon.Cap width={22} height={22} />
            </div>
            <div>
              <p className="eyebrow !text-violet-400 mb-2">Education</p>
              <p className="font-display text-lg text-white leading-snug">{education.school}</p>
              <p className="mt-1 text-mist-300">{education.degree}</p>
              <p className="mt-1 font-mono text-xs text-mist-500">{education.period}</p>
            </div>
          </div>
        </Reveal>

        {/* Highlights */}
        <Reveal delay={0.1} className="md:col-span-3">
          <div onMouseMove={glowMove} className="card glow-card h-full p-7">
            <p className="eyebrow mb-4">Beyond the code</p>
            <ul className="space-y-4">
              {highlights.map((h) => (
                <li key={h.title} className="group/li flex gap-3 rounded-lg p-2 -m-2 transition hover:bg-white/[0.03]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-400 transition group-hover/li:scale-150 group-hover/li:bg-cyan-400" />
                  <div>
                    <p className="text-white text-sm font-medium">{h.title}</p>
                    <p className="text-sm text-mist-500 leading-relaxed">{h.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
