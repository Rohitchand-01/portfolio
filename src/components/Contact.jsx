import { useState } from "react";
import { SectionHeader, Reveal, Icon, glowMove, socialIcon } from "./ui";
import Form from "./Form";
import { profile } from "../data";

const CopyRow = ({ icon: I, label, value, href }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard unavailable */ }
  };
  return (
    <div className="group flex items-center gap-4 rounded-xl border border-white/[0.06] bg-ink-950/40 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_10px_30px_-12px_rgba(46,230,245,0.5)]">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-lime-400/10 text-lime-400 transition duration-500 group-hover:rotate-[-12deg] group-hover:scale-110"><I width={18} height={18} /></span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-wider text-mist-500">{label}</p>
        {href ? (
          <a href={href} className="block truncate text-white hover:text-lime-300">{value}</a>
        ) : (
          <p className="truncate text-white">{value}</p>
        )}
      </div>
      <button onClick={copy} className="grid h-9 w-9 place-items-center rounded-lg text-mist-500 hover:bg-white/5 hover:text-white" aria-label={`Copy ${label}`}>
        {copied ? <Icon.Check width={16} height={16} className="text-lime-400" /> : <Icon.Copy width={16} height={16} />}
      </button>
    </div>
  );
};

const Contact = () => (
  <section id="contact" className="relative py-24 md:py-32">
    <div className="container-x">
      <SectionHeader index="06" eyebrow="Contact" title={<>Let's build something <span className="text-gradient">reliable.</span></>}>
        Hiring for a full-stack, backend or AI-infra role, or have a product to build? My inbox is open.
      </SectionHeader>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="flex h-full flex-col gap-3">
            <CopyRow icon={Icon.Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <CopyRow icon={Icon.Pin} label="Location" value={`${profile.location} · Open to remote`} />
            <a href={profile.calendar} target="_blank" rel="noreferrer" className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-lime-400/25 bg-lime-400/[0.06] p-4 transition duration-300 hover:-translate-y-1 hover:bg-lime-400/10 hover:shadow-[0_10px_40px_-12px_rgba(200,247,58,0.6)]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-lime-400 text-ink-950"><Icon.Calendar width={18} height={18} /></span>
              <div className="flex-1">
                <p className="text-white font-medium">Book a call</p>
                <p className="text-sm text-mist-300">Grab a slot on my calendar</p>
              </div>
              <Icon.Arrow className="text-lime-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
              {profile.socials.map((s) => {
                const I = socialIcon(s.name);
                return (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/[0.06] p-3 text-sm text-mist-300 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/[0.06] hover:text-white">
                    <span className="transition duration-300 group-hover:scale-125 group-hover:text-lime-300"><I /></span> {s.name}
                    <Icon.Arrow width={14} height={14} className="ml-auto opacity-0 -translate-x-2 transition group-hover:opacity-100 group-hover:translate-x-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div onMouseMove={glowMove} className="card glow-card p-7 md:p-9">
            <Form />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Contact;
