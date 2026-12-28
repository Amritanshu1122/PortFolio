import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Search, X } from 'lucide-react';
import { navSections, profile, recruiterNavSections, resume } from '../config';
import { EASE } from './ui';

type Props = {
  mode: 'interactive' | 'recruiter';
  active: string;
  onToggleMode: () => void;
  onOpenPalette: () => void;
};

export default function Nav({ mode, active, onToggleMode, onOpenPalette }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMac] = useState(() => typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.platform));

  const isRecruiter = mode === 'recruiter';
  const links = isRecruiter ? recruiterNavSections : navSections;
  const activeLink = !isRecruiter && active === 'education' ? 'experience' : active;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [mode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Primary"
        className={`relative mx-auto flex w-full max-w-5xl items-center justify-between gap-2 rounded-2xl border px-3 py-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-line/90 bg-obsidian/85 shadow-[0_18px_50px_-24px_rgb(0_0_0_/_0.95)]'
            : 'border-line/70 bg-obsidian/60'
        }`}
      >
        <a
          href="#top"
          aria-label="Amritanshu Mishra — back to top"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet/40 bg-violet/10 font-head text-base font-bold text-ink transition hover:border-violet hover:bg-violet/20"
        >
          A<span className="text-violet-soft">M</span>
        </a>

        <div className="mx-auto hidden min-w-0 items-center justify-center gap-0.5 lg:flex">
          {links.map(link => {
            const isActive = activeLink === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm transition ${isActive ? 'text-ink' : 'text-soft hover:text-ink'}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full border border-violet/30 bg-violet/15"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <a
            href={resume.download}
            aria-label="Download resume"
            title="Download resume"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-line bg-panel/60 px-3 text-sm text-soft transition hover:border-violet/60 hover:text-ink sm:inline-flex"
          >
            <Download size={15} aria-hidden="true" />
            <span className="hidden 2xl:inline">Resume</span>
          </a>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label={`Open command palette (${isMac ? 'Command' : 'Control'} K)`}
            className="hidden h-9 items-center gap-2 rounded-full border border-line bg-panel/60 px-3 text-sm text-soft transition hover:border-violet/60 hover:text-ink sm:inline-flex"
          >
            <Search size={15} aria-hidden="true" />
            <span className="hidden 2xl:inline">Search</span>
            <kbd className="kbd hidden xl:inline-flex">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isRecruiter}
            aria-label="Recruiter Mode"
            title="Switch between interactive and recruiter view"
            onClick={onToggleMode}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-2.5 text-sm transition ${
              isRecruiter ? 'border-violet/60 bg-violet/15 text-ink' : 'border-line bg-panel/60 text-soft hover:border-violet/50 hover:text-ink'
            }`}
          >
            <span className="hidden md:inline">Recruiter</span>
            <span className={`relative h-5 w-9 rounded-full border transition ${isRecruiter ? 'border-violet/60 bg-violet' : 'border-line bg-obsidian'}`} aria-hidden="true">
              <span
                className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full transition-all duration-200 ${
                  isRecruiter ? 'left-[19px] bg-obsidian' : 'left-[3px] bg-violet-soft'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            className="icon-btn h-9 w-9 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(v => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-30 bg-obsidian/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="menu"
              id="mobile-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="fixed inset-x-3 top-[4.5rem] z-40 max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-2xl border border-line bg-panel/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <p className="eyebrow px-2">{isRecruiter ? 'Recruiter view' : 'Explore'}</p>
              <div className="mt-3 flex flex-col">
                {links.map(link => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={activeLink === link.id ? 'location' : undefined}
                    className={`rounded-xl px-3 py-3 text-base transition ${activeLink === link.id ? 'bg-violet/10 text-ink' : 'text-soft hover:bg-panel hover:text-ink'}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4">
                <a href={resume.download} className="btn-outline px-4 py-2.5" onClick={() => setOpen(false)}>
                  <Download size={15} aria-hidden="true" />Resume
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenPalette();
                  }}
                  className="btn-outline px-4 py-2.5"
                >
                  <Search size={15} aria-hidden="true" />Search
                </button>
              </div>

              <div className="mt-2 flex gap-2">
                <a href={`mailto:${profile.email}`} className="btn-quiet flex-1 justify-center">Email</a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-quiet flex-1 justify-center">GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-quiet flex-1 justify-center">LinkedIn</a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
