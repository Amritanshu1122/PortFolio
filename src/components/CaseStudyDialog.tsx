import { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { projects } from '../config';
import ProjectVisual from './ProjectVisual';

export default function CaseStudyDialog({ repo, onClose }: { repo: string | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const project = projects.find(p => p.repo === repo);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;
    if (!dialog.open) dialog.showModal();
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={event => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      aria-labelledby="case-study-title"
      className="m-auto w-[min(700px,94vw)] overflow-hidden rounded-2xl border border-line bg-panel p-0 text-ink shadow-2xl"
    >
      {project && (
        <div className="flex max-h-[88vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
            <div>
              <p className="eyebrow">Case study</p>
              <h2 id="case-study-title" className="mt-2 text-2xl font-bold text-ink sm:text-3xl">{project.title}</h2>
              <p className="mt-1.5 text-sm text-soft">{project.category}</p>
            </div>
            <button type="button" onClick={() => dialogRef.current?.close()} className="icon-btn shrink-0" aria-label="Close case study">
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="thin-scroll overflow-y-auto p-5 sm:p-6">
            <div className="relative mb-6 h-40 overflow-hidden rounded-xl border border-line/70 bg-obsidian sm:h-48">
              <ProjectVisual repo={project.repo} />
            </div>

            <h3 className="text-lg font-semibold text-ink">Overview</h3>
            <p className="mt-2 leading-relaxed text-soft">{project.text}</p>

            <h3 className="mt-6 text-lg font-semibold text-ink">Technologies</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="tech-chip">{t}</span>
              ))}
            </div>

            <h3 className="mt-6 text-lg font-semibold text-ink">Links</h3>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn-outline px-4 py-2">
                <Github size={16} aria-hidden="true" />Repository
              </a>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary px-4 py-2">
                  <ExternalLink size={16} aria-hidden="true" />Live demo
                </a>
              )}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-soft">
              This case study uses the project information published in this portfolio. More detail is available in the repository.
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
