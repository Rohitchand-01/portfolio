import { motion } from "framer-motion";
import { profile } from "../data";
import { sections } from "./Navbar";
import { Magnetic, Icon } from "./ui";

const Footer = () => (
  <footer className="relative z-10 overflow-hidden border-t border-white/[0.06] pt-20 pb-10">
    <div className="container-x">
      <motion.a
        href={`mailto:${profile.email}`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="group block text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-mist-500">Got an idea?</p>
        <p className="relative mt-4 font-display text-[13vw] md:text-[9rem] font-bold leading-none tracking-tighter">
          <span className="text-outline transition-opacity duration-500 group-hover:opacity-0">Let's talk</span>
          <span className="text-gradient absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">Let's talk</span>
        </p>
      </motion.a>
      <div className="mt-10 flex justify-center">
        <Magnetic>
          <a href={profile.calendar} target="_blank" rel="noreferrer" className="btn-primary !px-7 !py-3">
            <Icon.Calendar width={16} height={16} /> Book a call
          </a>
        </Magnetic>
      </div>

      <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 md:flex-row">
        <p className="text-sm text-mist-500">
          © {new Date().getFullYear()} {profile.name} · Built with React, Tailwind & Framer Motion
        </p>
        <nav className="flex flex-wrap justify-center gap-5 text-sm text-mist-500">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="relative transition hover:text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-lime-400 after:to-cyan-400 after:transition-transform hover:after:scale-x-100">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
