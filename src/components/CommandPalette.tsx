import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Award, Briefcase, Bot, Copy, Download, FileText, FlaskConical, FolderKanban, Github,
  GraduationCap, Home, LayoutTemplate, Linkedin, Mail, Search, Sparkles, TerminalSquare,
  User, Wrench, type LucideIcon,
} from 'lucide-react';
import { navSections, profile, projects, resume, skills } from '../config';
import { EASE } from './ui';

type PaletteItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon;
  run: () => void;
};

type Props = {
  isRecruiter: boolean;
  onClose: () => void;
  onToggleMode: () => void;
  onOpenCaseStudy: (repo: string) => void;
  onSelectSkill: (category: string) => void;
  onOpenTerminal: () => void;
  onOpenAssistant: () => void;
  onToast: (message: string) => void;
};

const sectionIcons: Record<string, LucideIcon> = {
  about: User,
  skills: Wrench,
  projects: FolderKanban,
  experience: Briefcase,
  research: FlaskConical,
  certifications: Award,
  contact: Mail,
};

export default function CommandPalette({
  isRecruiter, onClose, onToggleMode, onOpenCaseStudy, onSelectSkill, onOpenTerminal, onOpenAssistant, onToast,
}: Props) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const go = (id: string) => {
      onClose();
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }, 70);
    };

    const list: PaletteItem[] = [
      { id: 'home', group: 'Navigate', label: 'Go to top / Home', icon: Home, run: () => go('top') },
      ...navSections.map(section => ({
        id: `nav-${section.id}`,
        group: 'Navigate',
        label: `Go to ${section.label}`,
        icon: sectionIcons[section.id] ?? LayoutTemplate,
        run: () => go(section.id),
      })),
      { id: 'nav-education', group: 'Navigate', label: 'Go to Education', icon: GraduationCap, keywords: 'college cgpa degree cmr', run: () => go('education') },
      ...projects.filter(p => p.show).map(project => ({
        id: `project-${project.repo}`,
        group: 'Projects',
        label: `Open case study: ${project.title}`,
        hint: project.category,
        keywords: `${project.tech.join(' ')} ${project.filters.join(' ')} ${project.repo}`,
        icon: FolderKanban,
        run: () => {
          onClose();
          window.setTimeout(() => onOpenCaseStudy(project.repo), 60);
        },
      })),
      ...skills.map(([category, list]) => ({
        id: `skill-${category}`,
        group: 'Skills',
        label: `Explore ${category} skills`,
        hint: `${list.length} technologies`,
        keywords: list.join(' '),
        icon: Wrench,
        run: () => {
          onSelectSkill(category);
          go('skills');
        },
      })),
      {
        id: 'toggle-mode',
        group: 'Actions',
        label: isRecruiter ? 'Switch to Interactive Mode' : 'Switch to Recruiter Mode',
        keywords: 'recruiter cv resume mode toggle view',
        icon: Sparkles,
        run: () => {
          onClose();
          onToggleMode();
        },
      },
      {
        id: 'download-resume',
        group: 'Actions',
        label: 'Download Resume',
        keywords: 'cv pdf',
        icon: Download,
        run: () => {
          onClose();
          window.open(resume.download, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'view-resume',
        group: 'Actions',
        label: 'View Resume',
        keywords: 'cv pdf open',
        icon: FileText,
        run: () => {
          onClose();
          window.open(resume.view, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'open-terminal',
        group: 'Actions',
        label: 'Open Developer Terminal',
        keywords: 'console command line shell',
        icon: TerminalSquare,
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        keywords: 'mail contact clipboard',
        icon: Copy,
        run: () => {
          onClose();
          navigator.clipboard?.writeText(profile.email)
            .then(() => onToast('Email copied to clipboard'))
            .catch(() => onToast(`Copy failed — email is ${profile.email}`));
        },
      },
      {
        id: 'github',
        group: 'Links',
        label: 'Open GitHub Profile',
        keywords: 'code repositories',
        icon: Github,
        run: () => {
          onClose();
          window.open(profile.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        keywords: 'professional network',
        icon: Linkedin,
        run: () => {
          onClose();
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'email',
        group: 'Links',
        label: 'Email Amritanshu',
        hint: profile.email,
        keywords: 'contact mail send message',
        icon: Mail,
        run: () => {
          onClose();
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: 'contact',
        group: 'Links',
        label: 'Contact section & message form',
        keywords: 'message connect hire form',
        icon: Mail,
        run: () => go('contact'),
      },
    ];

    if (!isRecruiter) {
      list.push({
        id: 'open-assistant',
        group: 'Actions',
        label: 'Ask My AI Assistant',
        keywords: 'chat bot faq questions',
        icon: Bot,
        run: () => {
          onClose();
          window.setTimeout(() => onOpenAssistant(), 80);
        },
      });
    }

    return list;
  }, [isRecruiter, onClose, onOpenAssistant, onOpenCaseStudy, onOpenTerminal, onSelectSkill, onToast, onToggleMode]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const words = q.split(/\s+/);
    return items.filter(item => {
      const haystack = `${item.label} ${item.group} ${item.hint ?? ''} ${item.keywords ?? ''}`.toLowerCase();
      return words.every(word => haystack.includes(word));
    });
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const runItem = (item: PaletteItem | undefined) => {
    if (item) item.run();
  };

  const onInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(i => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(i => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runItem(results[activeIndex]);
    }
  };

  const onPanelKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab') return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>('input, button:not([tabindex="-1"])');
    if (!focusable || !focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[10vh] sm:px-4 sm:pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="absolute inset-0 bg-obsidian/75 backdrop-blur-sm"
      />
      <motion.div
        ref={panelRef}
        initial={{ opacity: 0, y: -14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{ duration: 0.22, ease: EASE }}
        onKeyDown={onPanelKeyDown}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_80px_-20px_rgb(0_0_0_/_0.9)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} className="shrink-0 text-violet-soft" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-autocomplete="list"
            aria-activedescendant={results[activeIndex] ? `cmd-${results[activeIndex].id}` : undefined}
            aria-label="Search commands, projects, sections and skills"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Search projects, sections, skills and actions..."
            autoComplete="off"
            spellCheck={false}
            className="h-14 w-full bg-transparent text-[15px] text-ink placeholder:text-soft/70 focus:outline-none"
          />
          <button type="button" onClick={onClose} className="kbd shrink-0" aria-label="Close command palette">Esc</button>
        </div>

        <div ref={listRef} id="command-list" role="listbox" aria-label="Commands" className="thin-scroll max-h-[min(58vh,430px)] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-3 py-10 text-center text-sm text-soft">No results for &ldquo;{query}&rdquo;. Try &ldquo;projects&rdquo;, &ldquo;resume&rdquo; or &ldquo;recruiter&rdquo;.</p>
          ) : (
            results.map((item, index) => {
              const Icon = item.icon;
              const showGroup = index === 0 || results[index - 1].group !== item.group;
              const active = index === activeIndex;
              return (
                <div key={item.id}>
                  {showGroup && (
                    <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-soft first:pt-1">{item.group}</p>
                  )}
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    id={`cmd-${item.id}`}
                    data-index={index}
                    tabIndex={-1}
                    onMouseMove={() => setActiveIndex(index)}
                    onClick={() => runItem(item)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${active ? 'bg-violet/15 text-ink' : 'text-soft hover:bg-panel'}`}
                  >
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${active ? 'border-violet/50 bg-violet/15 text-violet-soft' : 'border-line bg-obsidian/60 text-soft'}`}>
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-ink">{item.label}</span>
                      {item.hint && <span className="mt-0.5 block truncate text-xs text-soft">{item.hint}</span>}
                    </span>
                    {active && <span className="kbd hidden sm:inline-flex">↵</span>}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-xs text-soft">
          <span className="flex items-center gap-1.5"><kbd className="kbd">↑</kbd><kbd className="kbd">↓</kbd> navigate <kbd className="kbd ml-2">↵</kbd> open</span>
          <span className="flex items-center gap-1.5"><kbd className="kbd">Esc</kbd> close</span>
        </div>
      </motion.div>
    </div>
  );
}
