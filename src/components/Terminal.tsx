import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { TerminalSquare, X } from 'lucide-react';
import { certificates, education, experience, papers, profile, projects, resume, roles, skills } from '../config';
import { EASE } from './ui';

type Line = { id: number; text: string; tone: 'input' | 'output' | 'banner'; delay: number };

const commandNames = [
  'help', 'whoami', 'about', 'skills', 'projects', 'experience', 'education',
  'research', 'achievements', 'resume', 'github', 'linkedin', 'contact', 'clear', 'exit',
];

const shown = projects.filter(p => p.show);
const achievementCertificates = certificates.filter(c => c[0] === 'Achievements');
const certificateGroups = Array.from(new Set(certificates.map(c => c[0])));

const helpLines = [
  'Available commands:',
  '  help          show this list',
  '  whoami        who is Amritanshu',
  '  about         short introduction',
  '  skills        skills by category',
  '  projects      featured projects and repositories',
  '  experience    internships and roles',
  '  education     academic background',
  '  research      papers and publications',
  '  achievements  certifications and awards',
  '  resume        open the resume in a new tab',
  '  github        open the GitHub profile',
  '  linkedin      open the LinkedIn profile',
  '  contact       contact details',
  '  clear         clear the terminal',
  '  exit          close the terminal',
];

function commandOutput(cmd: string): string[] {
  switch (cmd) {
    case 'help':
      return helpLines;
    case 'whoami':
      return [profile.name, profile.title, `Location: ${profile.location}`];
    case 'about':
      return [profile.intro, `Focus areas: ${roles.join(', ')}`];
    case 'skills':
      return skills.map(([category, list]) => `${category}: ${list.join(', ')}`);
    case 'projects':
      return shown.flatMap(project => [
        `${project.title} — ${project.category}`,
        `  ${project.code}${project.demo ? `\n  Live demo: ${project.demo}` : ''}`,
      ]);
    case 'experience':
      return experience.map(([org, role, when]) => `${when} · ${org} — ${role}`);
    case 'education':
      return education.map(([school, course, note, cgpa]) => `${school} — ${course} (${note})${cgpa ? ` · CGPA ${cgpa}` : ''}`);
    case 'research':
      return papers.flatMap(paper => [
        paper.title,
        `  ${paper.status} · ${paper.venue}${paper.link ? `\n  ${paper.link}` : ''}`,
      ]);
    case 'achievements':
      return [
        ...achievementCertificates.map(cert => `${cert[1]} — ${cert[2]}`),
        `${certificates.length} credentials in total (${certificateGroups.join(', ')}). Browse them in the Certificates section (#certifications).`,
      ];
    case 'resume':
      return [
        'Opening the resume in a new tab...',
        `View: ${resume.view}`,
        `Download: ${resume.download}`,
      ];
    case 'github':
      return [`Opening GitHub...`, profile.github];
    case 'linkedin':
      return [`Opening LinkedIn...`, profile.linkedin];
    case 'contact':
      return [
        `Email: ${profile.email}`,
        `Location: ${profile.location}`,
        `LinkedIn: ${profile.linkedin}`,
        `GitHub: ${profile.github}`,
      ];
    case 'sudo':
      return ['Nice try. This terminal is read-only.'];
    case 'hire':
    case 'hire-me':
      return [`Great — let's talk. Email ${profile.email} or open the Contact section (#contact).`];
    case 'coffee':
      return ['Data runs on coffee. Try "projects" or "contact" next.'];
    case 'ls':
      return ['about  skills  projects  experience  research  certifications  contact'];
    case 'pwd':
      return ['/home/visitor/amritanshu-portfolio'];
    default:
      return [`${cmd}: command not found. Type "help" for available commands.`];
  }
}

export default function Terminal({ onClose }: { onClose: () => void }) {
  const [lines, setLines] = useState<Line[]>([
    { id: 1, text: 'Amritanshu Mishra — portfolio terminal', tone: 'banner', delay: 0 },
    { id: 2, text: 'Type "help" to list commands, or try "whoami", "projects", "skills", "contact".', tone: 'banner', delay: 60 },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const [opened, setOpened] = useState(false);
  const idRef = useRef(2);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => setOpened(true), 10);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();
    setHistory(prev => [...prev, raw.trim()]);
    setHistIndex(-1);
    setInput('');

    if (cmd === 'clear') {
      setLines([]);
      return;
    }
    if (cmd === 'exit') {
      onClose();
      return;
    }

    const out = commandOutput(cmd);
    const inputLine: Line = { id: ++idRef.current, text: `visitor@amritanshu:~$ ${trimmed}`, tone: 'input', delay: 0 };
    const outputLines: Line[] = out.map((text, i) => ({
      id: ++idRef.current,
      text,
      tone: 'output',
      delay: Math.min((i + 1) * 40, 480),
    }));
    setLines(prev => [...prev, inputLine, ...outputLines]);

    if (cmd === 'resume') window.open(resume.view, '_blank', 'noopener,noreferrer');
    if (cmd === 'github') window.open(profile.github, '_blank', 'noopener,noreferrer');
    if (cmd === 'linkedin') window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
    inputRef.current?.focus();
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    execute(input);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const next = histIndex === -1 ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(next);
      setInput(history[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (histIndex === -1) return;
      const next = histIndex + 1;
      if (next >= history.length) {
        setHistIndex(-1);
        setInput('');
      } else {
        setHistIndex(next);
        setInput(history[next]);
      }
    }
  };

  const typed = input.trim().toLowerCase();
  const suggestions = typed ? commandNames.filter(name => name.startsWith(typed) && name !== typed).slice(0, 5) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: opened ? 1 : 0, y: opened ? 0 : 24, scale: opened ? 1 : 0.98 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.25, ease: EASE }}
      role="dialog"
      aria-label="Developer terminal"
      className="fixed inset-x-3 bottom-3 z-[80] flex h-[min(460px,70vh)] flex-col overflow-hidden rounded-2xl border border-line bg-obsidian/95 shadow-[0_30px_80px_-20px_rgb(0_0_0_/_0.95)] backdrop-blur-xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[min(680px,calc(100vw-2rem))]"
    >
      <div className="flex items-center gap-3 border-b border-line bg-panel/70 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-soft/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-violet/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <p className="flex items-center gap-2 font-mono text-xs text-soft">
          <TerminalSquare size={14} aria-hidden="true" />visitor@amritanshu: ~
        </p>
        <button type="button" onClick={onClose} className="icon-btn ml-auto h-8 w-8" aria-label="Close terminal">
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <div ref={scrollRef} role="log" aria-live="polite" aria-label="Terminal output" className="thin-scroll flex-1 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed">
        {lines.map(line => (
          <p
            key={line.id}
            className={`term-line whitespace-pre-wrap break-words ${line.tone === 'input' ? 'text-violet-soft' : line.tone === 'banner' ? 'text-soft' : 'text-ink/90'}`}
            style={{ animationDelay: `${line.delay}ms` }}
          >
            {line.text}
          </p>
        ))}
      </div>

      <form onSubmit={submit} className="border-t border-line bg-panel/50 px-4 py-3">
        {suggestions.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1.5" aria-label="Command suggestions">
            {suggestions.map(name => (
              <button
                key={name}
                type="button"
                onMouseDown={e => e.preventDefault()}
                onClick={() => execute(name)}
                className="rounded-md border border-line bg-obsidian/70 px-2 py-1 font-mono text-xs text-violet-soft transition hover:border-violet/60"
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0 font-mono text-[13px] text-violet-soft">visitor@amritanshu:~$</label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="min-w-0 flex-1 bg-transparent font-mono text-[13px] text-ink placeholder:text-soft/40 focus:outline-none"
            placeholder="type a command..."
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-describedby="terminal-hint"
          />
        </div>
        <p id="terminal-hint" className="mt-2 hidden text-[11px] text-soft sm:block">Type help · ↑/↓ for history · Esc to close. Only portfolio commands are available.</p>
      </form>
    </motion.div>
  );
}
