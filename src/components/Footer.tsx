import { Command, Download, Github, Linkedin, Mail, TerminalSquare } from 'lucide-react';
import { navSections, profile, resume } from '../config';

type Props = {
  isMac: boolean;
  isRecruiter: boolean;
  onOpenPalette: () => void;
  onOpenTerminal: () => void;
};

export default function Footer({ isMac, isRecruiter, onOpenPalette, onOpenTerminal }: Props) {
  return (
    <footer className="relative mt-8 border-t border-line/80">
      <div className="container-pro py-10">
        <div className="grid gap-8 md:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet/40 bg-violet/10 font-head text-base font-bold text-ink">
                A<span className="text-violet-soft">M</span>
              </span>
              <div>
                <p className="font-head text-base font-bold text-ink">{profile.name}</p>
                <p className="text-sm text-soft">{profile.title}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email Amritanshu" title="Email">
                <Mail size={16} aria-hidden="true" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile" title="GitHub">
                <Github size={16} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile" title="LinkedIn">
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a href={resume.download} className="icon-btn" aria-label="Download resume" title="Download resume">
                <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer sections">
            <p className="eyebrow">Sections</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navSections.map(section => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-soft transition hover:text-ink">{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Shortcuts</p>
            <div className="mt-3 flex flex-col items-start gap-2 text-sm">
              <button type="button" onClick={onOpenPalette} className="inline-flex items-center gap-2 text-soft transition hover:text-ink">
                <Command size={15} aria-hidden="true" />Command palette
                <kbd className="kbd">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
              </button>
              <button type="button" onClick={onOpenTerminal} className="inline-flex items-center gap-2 text-soft transition hover:text-ink">
                <TerminalSquare size={15} aria-hidden="true" />Developer terminal
                <kbd className="kbd">{isMac ? '⌘' : 'Ctrl'}+`</kbd>
              </button>
              <p className="text-soft">{isRecruiter ? 'Recruiter view active' : 'Interactive view active'}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/70 pt-6 text-sm text-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
