import { motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 18, className = "", as = "div" }) => {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay, ease }}>
      {children}
    </M>
  );
};

/** Section opener: small label, big light headline (one phrase in blue), lede on the right. */
export const SectionHead = ({ eyebrow, title, children }) => (
  <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2 mt-5">{title}</h2>
    </Reveal>
    {children && <Reveal delay={0.08}><p className="max-w-[46ch] text-[18px] leading-relaxed lg:pb-2">{children}</p></Reveal>}
  </div>
);

export const Section = ({ id, className = "", children }) => (
  <section id={id} className={`border-t hair py-24 md:py-32 ${className}`}>
    <div className="wrap">{children}</div>
  </section>
);

export const Arrow = ({ className = "" }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowRight = ({ className = "" }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

/** Small line icons, drawn on a 24px grid. */
export const Icon = ({ name, className = "" }) => {
  const paths = {
    terminal: <><path d="m5 8 4 4-4 4" /><path d="M12 16h7" /><rect x="2" y="3" width="20" height="18" rx="2" /></>,
    bug: <><rect x="7" y="8" width="10" height="12" rx="5" /><path d="M12 8V5m-3 0h6M3 13h4m10 0h4M4 19l3-2m13 2-3-2M4 7l3 2m13-2-3 2" /></>,
    scale: <><path d="M12 3v18M5 21h14M6 7h12" /><path d="m6 7-3 7a3 3 0 0 0 6 0Zm12 0-3 7a3 3 0 0 0 6 0Z" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5" />,
    rocket: <><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" /><path d="M9 15 6 12c1-4 4-8 12-9-1 8-5 11-9 12Z" /><circle cx="14.5" cy="9.5" r="1.5" /></>,
  };
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
};
