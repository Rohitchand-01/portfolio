import { useEffect, useRef, useState } from "react";
import { profile, experiences, projects, skillGroups, clients } from "../data";

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const COMMANDS = {
  help: () => [
    ["muted", "Available commands:"],
    ...[
      ["whoami", "who is Rohit?"],
      ["experience", "where I've worked"],
      ["projects", "things I've built"],
      ["skills", "my stack"],
      ["benchmarks", "AI evaluation work"],
      ["contact", "how to reach me"],
      ["resume", "open my resume"],
      ["goto <section>", "scroll to a section"],
      ["clear", "clear the screen"],
    ].map(([c, d]) => ["row", c, d]),
  ],
  whoami: () => [
    ["accent", `${profile.name} — ${profile.role}`],
    ["text", "Full-stack + backend engineer. React, Next.js, Node.js, Python, Docker."],
    ["text", "Co-founder @ Outlynk. Author of Terminal-Bench & SWE-bench tasks."],
  ],
  experience: () =>
    experiences.map((e) => ["row", e.company, `${e.role} · ${e.period}`]),
  projects: () => [
    ...projects.map((p) => ["row", p.name, p.subtitle]),
    ["muted", "→ type 'goto projects' to see them"],
  ],
  skills: () => skillGroups.slice(0, 4).map((g) => ["row", g.name, g.skills.slice(0, 5).join(", ") + "…"]),
  benchmarks: () => [
    ["accent", "Terminal-Bench 2.0 / 3.0 / 4.0 · SWE-bench"],
    ["text", "90%+ acceptance rate on high-difficulty agentic coding tasks."],
    ["text", `Clients: ${clients.join(", ")}`],
  ],
  contact: () => [
    ["row", "email", profile.email],
    ["row", "phone", profile.phone],
    ["row", "location", profile.location],
  ],
  resume: () => {
    window.open(profile.resume, "_blank", "noopener");
    return [["accent", "Opening resume…"]];
  },
  ls: () => [["text", "about/  experience/  benchmarks/  projects/  skills/  contact/"]],
  sudo: (args) =>
    args.join(" ") === "hire-me"
      ? [["accent", "✔ Permission granted. Scrolling to contact…"], ["fx", () => go("contact")]]
      : [["err", "sudo: try 'sudo hire-me'"]],
  goto: (args) => {
    const id = (args[0] || "").toLowerCase();
    const map = { ai: "benchmarks", work: "projects" };
    const target = map[id] || id;
    if (document.getElementById(target)) {
      go(target);
      return [["accent", `→ ${target}`]];
    }
    return [["err", "usage: goto about|experience|benchmarks|projects|skills|contact"]];
  },
};

const INTRO = ["whoami"];

const Line = ({ l }) => {
  const [kind, a, b] = l;
  if (kind === "cmd")
    return (
      <div>
        <span className="text-lime-400">rohit@portfolio</span>
        <span className="text-mist-500">:~$</span> <span className="text-white">{a}</span>
      </div>
    );
  if (kind === "row")
    return (
      <div className="flex gap-3">
        <span className="w-28 shrink-0 text-violet-400 truncate">{a}</span>
        <span className="text-mist-300">{b}</span>
      </div>
    );
  const cls = { accent: "text-lime-300", muted: "text-mist-500", err: "text-rose-400", text: "text-mist-300" }[kind];
  return <div className={cls}>{a}</div>;
};

const Terminal = () => {
  const [lines, setLines] = useState([["muted", "Welcome! Type 'help' to explore. Try 'sudo hire-me' ;)"]]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  const run = (raw, { fromUser = true } = {}) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const [name, ...args] = cmd.split(/\s+/);
    if (name === "clear") return setLines([]);
    const fn = COMMANDS[name.toLowerCase()];
    const out = fn ? fn(args) : [["err", `command not found: ${name}. Type 'help'.`]];
    out.filter((o) => o[0] === "fx").forEach((o) => setTimeout(o[1], 400));
    setLines((prev) => [...prev, ["cmd", cmd], ...out.filter((o) => o[0] !== "fx")]);
    if (fromUser) setHistory((h) => [cmd, ...h]);
  };

  // Typed intro
  useEffect(() => {
    let cancelled = false;
    const timers = [];
    let t = 600;
    INTRO.forEach((cmd) => {
      cmd.split("").forEach((_, i) => {
        timers.push(setTimeout(() => !cancelled && setInput(cmd.slice(0, i + 1)), (t += 70)));
      });
      timers.push(setTimeout(() => { if (!cancelled) { run(cmd, { fromUser: false }); setInput(""); } }, (t += 350)));
    });
    return () => { cancelled = true; timers.forEach(clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const onKey = (e) => {
    if (e.key === "Enter") { run(input); setInput(""); setHIdx(-1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); const i = Math.min(hIdx + 1, history.length - 1); if (history[i]) { setHIdx(i); setInput(history[i]); } }
    else if (e.key === "ArrowDown") { e.preventDefault(); const i = hIdx - 1; setHIdx(Math.max(i, -1)); setInput(i < 0 ? "" : history[i]); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(COMMANDS).find((c) => c.startsWith(input.toLowerCase()));
      if (m && input) setInput(m);
    }
  };

  const quick = ["help", "experience", "projects", "benchmarks", "contact"];

  return (
    <div className="card overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/5" onClick={() => inputRef.current?.focus({ preventScroll: true })}>
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-ink-850/80 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-mist-500">rohit@portfolio — zsh</span>
      </div>
      <div ref={bodyRef} className="h-[300px] md:h-[320px] overflow-y-auto px-4 py-4 font-mono text-[12.5px] leading-relaxed space-y-1">
        {lines.map((l, i) => <Line key={i} l={l} />)}
        <div className="flex items-center">
          <span className="text-lime-400">rohit@portfolio</span>
          <span className="text-mist-500">:~$</span>&nbsp;
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            className="flex-1 bg-transparent text-white outline-none caret-lime-400"
            aria-label="Terminal input"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] px-4 py-3">
        {quick.map((q) => (
          <button key={q} onClick={(e) => { e.stopPropagation(); run(q); }} className="rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-mist-300 hover:border-lime-400/50 hover:text-lime-300 transition">
            {q}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Terminal;
