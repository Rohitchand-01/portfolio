import { profile } from "../data";
import { sections, Mark } from "./Header";

const Footer = () => (
  <footer className="border-t hair">
    <div className="wrap flex flex-col gap-6 py-10 text-[14px] md:flex-row md:items-center md:justify-between">
      <a href="#top" className="group flex items-center gap-3 text-ink"><Mark className="h-7 w-7" /> {profile.name}</a>
      <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
        {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="text-muted transition-colors hover:text-ink">{s.label}</a>)}
      </nav>
      <p className="text-faint">© {new Date().getFullYear()} · Built with React and Tailwind CSS</p>
    </div>
  </footer>
);

export default Footer;
