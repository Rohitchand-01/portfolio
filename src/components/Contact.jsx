import { useState } from "react";
import { Reveal, Arrow } from "./ui";
import Form from "./Form";
import { profile } from "../data";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* no clipboard */ }
  };

  return (
    <section id="contact" className="border-t hair py-24 md:py-32">
      <div className="wrap">
        <Reveal className="dots relative overflow-hidden rounded-[6px] border hair bg-panel px-6 py-20 text-center md:py-28">
          <p className="eyebrow">Next step</p>
          <h2 className="h2 mx-auto mt-6 max-w-3xl">
            Hiring for a full-stack or AI role? <span className="accent">Let's talk about it.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[18px]">
            Pick a time that suits you on my calendar, or send a note below.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={profile.calendar} target="_blank" rel="noreferrer" className="btn-primary">Book a call</a>
            <button onClick={copy} className="btn-line" aria-live="polite">
              {copied ? "Email copied" : profile.email}
              <span className="font-mono text-[11px] text-faint">{copied ? "✓" : "copy"}</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-6 border-t hair">
              {[{ name: "Résumé", handle: "PDF", url: profile.resume }, ...profile.socials].map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b hair py-5">
                    <span className="text-[22px] font-light tracking-tight text-ink transition-colors group-hover:text-route">{s.name}</span>
                    <span className="flex items-center gap-3 text-[14px] text-faint">
                      {s.handle === "PDF" ? "PDF" : `@${s.handle}`}
                      <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-route" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">Send a message</p>
            <div className="mt-6"><Form /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
