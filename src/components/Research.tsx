import { Download, ExternalLink, FileText, FlaskConical } from 'lucide-react';
import { papers } from '../config';
import { Reveal, SectionHeading, SpotlightCard } from './ui';

export default function Research() {
  return (
    <section id="research" data-section className="section-shell scroll-mt-24">
      <div className="container-pro">
        <SectionHeading
          kicker="Research"
          title="Research & publications"
          intro="Work at the intersection of deep learning and cardiac care, focused on interpretable models and clinical insight."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {papers.map((paper, i) => {
            const Icon = i === 0 ? FileText : FlaskConical;
            const published = Boolean(paper.link);
            return (
              <Reveal key={paper.title} delay={i * 0.1}>
                <SpotlightCard className="glass flex h-full flex-col rounded-2xl p-5 transition hover:border-violet/40 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-obsidian/60 text-violet-soft">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs ${published ? 'border-violet/50 bg-violet/15 text-violet-soft' : 'border-line bg-obsidian/60 text-soft'}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${published ? 'bg-violet-soft' : 'bg-soft'}`} aria-hidden="true" />
                      {paper.status}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold leading-snug text-ink sm:text-2xl">{paper.title}</h3>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-violet-soft">{paper.venue}</p>
                  <p className="mt-4 text-sm leading-relaxed text-soft sm:text-base">{paper.text}</p>

                  {paper.link && (
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      <a className="btn-primary px-4 py-2" href={paper.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={15} aria-hidden="true" />View Published Paper
                      </a>
                      <a className="btn-outline px-4 py-2" href={paper.link} download target="_blank" rel="noopener noreferrer">
                        <Download size={15} aria-hidden="true" />Download PDF
                      </a>
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
