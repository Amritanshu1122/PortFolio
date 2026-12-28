import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projectFilters, projects } from '../config';
import ProjectVisual from './ProjectVisual';
import { EASE, SectionHeading, SpotlightCard } from './ui';

const shown = projects.filter(p => p.show);

export default function Projects({ onOpenCaseStudy }: { onOpenCaseStudy: (repo: string) => void }) {
  const [filter, setFilter] = useState('All');
  const filtered = shown.filter(p => filter === 'All' || p.filters.includes(filter));

  const spanFor = (index: number) => {
    if (filter === 'All') return index === 0 ? 'md:col-span-4' : 'md:col-span-2';
    if (filtered.length === 1) return 'md:col-span-6';
    if (filtered.length === 2) return 'md:col-span-3';
    return 'md:col-span-2';
  };

  return (
    <section id="projects" data-section className="section-shell scroll-mt-24">
      <div className="container-pro">
        <SectionHeading
          kicker="Selected work"
          title="Projects, with the details behind them."
          intro="Healthcare AI, cybersecurity, web and data analytics. Open any project for a case study with the overview, stack and repository links."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by focus area">
          {projectFilters.map(f => {
            const count = f === 'All' ? shown.length : shown.filter(p => p.filters.includes(f)).length;
            if (!count) return null;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition duration-200 ${
                  active ? 'border-violet bg-violet font-semibold text-obsidian' : 'border-line bg-panel/50 text-soft hover:border-violet/50 hover:text-ink'
                }`}
              >
                {f}
                <span className={`font-mono text-[11px] ${active ? 'text-obsidian/70' : 'text-soft'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-4 md:grid-cols-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, i) => {
              const span = spanFor(i);
              const featured = span === 'md:col-span-4' || span === 'md:col-span-3' || span === 'md:col-span-6';
              return (
                <motion.article
                  layout
                  key={project.repo}
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className={span}
                >
                  <SpotlightCard
                    tilt
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/60 p-2.5 backdrop-blur-xl hover:border-violet/50 sm:p-3"
                  >
                    <div className={`relative overflow-hidden rounded-xl border border-line/70 bg-obsidian ${featured ? 'h-52 sm:h-64' : 'h-36 sm:h-40'}`}>
                      <ProjectVisual repo={project.repo} />
                      <span className="chip absolute bottom-3 left-3 border-violet/30 bg-obsidian/75 text-violet-soft backdrop-blur">
                        {project.filters.join(' · ')}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                      <h3 className={`font-bold leading-snug text-ink ${featured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'}`}>{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-soft">{project.text}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map(t => (
                          <span key={t} className="tech-chip">{t}</span>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center gap-2 pt-5">
                        <button type="button" onClick={() => onOpenCaseStudy(project.repo)} className="btn-primary px-4 py-2">
                          Case study <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                        <a
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-btn h-9 w-9"
                          aria-label={`${project.title} source code on GitHub`}
                          title="View on GitHub"
                        >
                          <Github size={16} aria-hidden="true" />
                        </a>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-btn h-9 w-9"
                            aria-label={`${project.title} live demo`}
                            title="Open live demo"
                          >
                            <ExternalLink size={16} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
