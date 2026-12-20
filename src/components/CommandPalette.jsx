import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "./ui";
import { sections } from "./Navbar";
import { profile, projects } from "../data";

const buildActions = () => [
  ...sections.map((s) => ({ group: "Navigate", label: `Go to ${s.label}`, run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }) })),
  { group: "Actions", label: "Open resume", run: () => window.open(profile.resume, "_blank", "noopener") },
  { group: "Actions", label: "Copy email address", run: () => navigator.clipboard?.writeText(profile.email) },
  { group: "Actions", label: "Send an email", run: () => (window.location.href = `mailto:${profile.email}`) },
  { group: "Actions", label: "Book a call", run: () => window.open(profile.calendar, "_blank", "noopener") },
  ...profile.socials.map((s) => ({ group: "Social", label: `Open ${s.name}`, run: () => window.open(s.url, "_blank", "noopener") })),
  ...projects.map((p) => ({ group: "Projects", label: `${p.name} — ${p.subtitle}`, run: () => window.open(p.link, "_blank", "noopener") })),
];

const CommandPalette = ({ open, setOpen }) => {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  const actions = useMemo(buildActions, []);
  const list = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [setOpen]);

  useEffect(() => {
    if (open) { setQ(""); setIdx(0); setTimeout(() => inputRef.current?.focus(), 30); }
  }, [open]);

  const exec = (a) => { setOpen(false); setTimeout(a.run, 80); };

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && list[idx]) exec(list[idx]);
  };

  let lastGroup = null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            role="dialog"
            aria-label="Command palette"
            initial={{ scale: 0.96, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Icon.Search className="text-mist-500" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => { setQ(e.target.value); setIdx(0); }}
                onKeyDown={onKey}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent text-white placeholder:text-mist-500 outline-none"
              />
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-mist-500">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-mist-500">No results.</li>}
              {list.map((a, i) => {
                const header = a.group !== lastGroup;
                lastGroup = a.group;
                return (
                  <li key={a.label}>
                    {header && <p className="px-3 pb-1 pt-3 text-[10px] font-mono uppercase tracking-widest text-mist-500">{a.group}</p>}
                    <button
                      onMouseEnter={() => setIdx(i)}
                      onClick={() => exec(a)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${i === idx ? "bg-lime-400/10 text-lime-300" : "text-mist-100"}`}
                    >
                      {a.label}
                      {i === idx && <span className="font-mono text-[10px] text-mist-500">↵</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
