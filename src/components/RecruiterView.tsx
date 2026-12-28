import { Download, Eye, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { certificates, education, experience, papers, profile, projects, resume, roles, skills } from '../config';
import Certificates from './Certificates';
import Contact from './Contact';

const shown = projects.filter(p => p.show);
const totalSkills = skills.reduce((count, [, list]) => count + list.length, 0);
const achievements = certificates.filter(c => c[0] === 'Achievements');

function BlockTitle({ title, note }: { title: string; note?: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-line/70 pb-3">
      <h2 className="text-2xl font-bold tracking-[-0.01em] text-ink">{title}</h2>
      {note && <span className="font-mono text-xs text-soft">{note}</span>}
    </div>
  );
}

export default function RecruiterView({ onOpenCaseStudy }: { onOpenCaseStudy: (repo: string) => void }) {
  return (
    <div>
      <section id="top" className="pt-28 sm:pt-32">
        <div className="container-pro">
          <div id="about" data-section className="glass scroll-mt-28 rounded-2xl p-6 sm:p-10">
            <p className="eyebrow">Recruiter view</p>
            <h1 className="mt-3 text-4xl font-bold tracking-[-0.025em] text-ink sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-base text-violet-soft sm:text-lg">{profile.title}</p>
            <p className="mt-5 max-w-3xl leading-relaxed text-soft">{profile.intro}</p>
            <p className="mt-3 max-w-3xl leading-relaxed text-soft">
              Open to internships, full-time opportunities and professional collaborations in Data Analytics, Product Analytics and AI/ML.
            </p>

            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Location', profile.location],
                ['Focus', roles.join(', ')],
                ['Availability', 'Internships & full-time roles'],
                ['Education', 'B.Tech CSE, Final Year — CMR Technical Campus, Hyderabad · CGPA 7.6/10'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-line bg-obsidian/50 p-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-soft">{label}</dt>
                  <dd className="mt-1.5 leading-snug text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn-primary" href={resume.download}><Download size={16} aria-hidden="true" />Download Resume</a>
              <a className="btn-outline" href={resume.view} target="_blank" rel="noopener noreferrer"><Eye size={16} aria-hidden="true" />View Resume</a>
              <a className="btn-outline" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" />Email</a>
              <a className="btn-outline" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</a>
              <a className="btn-outline" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" data-section className="scroll-mt-28 py-10">
        <div className="container-pro">
          <BlockTitle title="Skills" note={`${skills.length} categories · ${totalSkills} skills`} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(([category, list]) => (
              <div key={category} className="glass rounded-2xl p-5">
                <h3 className="text-base font-bold text-ink">{category}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {list.map(item => (
                    <span key={item} className="tech-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" data-section className="scroll-mt-28 py-10">
        <div className="container-pro">
          <BlockTitle title="Experience" note={`${experience.length} internships`} />
          <ol className="glass divide-y divide-line/70 rounded-2xl">
            {experience.map(([org, role, when]) => (
              <li key={org} className="flex flex-col gap-1.5 p-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-bold text-ink">{org}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-soft">{role}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-violet-soft">{when}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="education" data-section className="scroll-mt-28 py-10">
        <div className="container-pro">
          <BlockTitle title="Education" />
          <ol className="glass divide-y divide-line/70 rounded-2xl">
            {education.map(([school, course, note, cgpa]) => (
              <li key={course} className="flex flex-col gap-1.5 p-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-bold text-ink">{school}</h3>
                  <p className="mt-1 text-sm text-ink">{course} · {note}</p>
                </div>
                {cgpa && <p className="shrink-0 rounded-full border border-violet/40 bg-violet/10 px-3 py-1 font-mono text-xs text-violet-soft">CGPA {cgpa}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="projects" data-section className="scroll-mt-28 py-10">
        <div className="container-pro">
          <BlockTitle title="Featured Projects" note={`${shown.length} projects`} />
          <div className="grid gap-4 sm:grid-cols-2">
            {shown.map(project => (
              <article key={project.repo} className="glass flex flex-col rounded-2xl p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-violet-soft">{project.category}</p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-ink">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{project.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map(tech => (
                    <span key={tech} className="tech-chip">{tech}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center gap-2 pt-5">
                  <button type="button" onClick={() => onOpenCaseStudy(project.repo)} className="btn-outline px-4 py-2">
                    Case study <ExternalLink size={15} aria-hidden="true" />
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
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="research" data-section className="scroll-mt-28 py-10">
        <div className="container-pro">
          <BlockTitle title="Research & Publications" note={`${papers.length} papers`} />
          <ol className="glass divide-y divide-line/70 rounded-2xl">
            {papers.map(paper => (
              <li key={paper.title} className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="max-w-2xl text-lg font-bold leading-snug text-ink">{paper.title}</h3>
                  <span className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs ${paper.link ? 'border-violet/50 bg-violet/15 text-violet-soft' : 'border-line bg-obsidian/60 text-soft'}`}>
                    {paper.status}
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-violet-soft">{paper.venue}</p>
                <p className="mt-3 text-sm leading-relaxed text-soft">{paper.text}</p>
                {paper.link && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a className="btn-outline px-4 py-2" href={paper.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={15} aria-hidden="true" />View Published Paper
                    </a>
                    <a className="btn-outline px-4 py-2" href={paper.link} download target="_blank" rel="noopener noreferrer">
                      <Download size={15} aria-hidden="true" />Download PDF
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="certifications" data-section className="scroll-mt-28 py-10">
        <div className="container-pro">
          <BlockTitle title="Certifications & Achievements" note={`${certificates.length} credentials${achievements.length ? ` · ${achievements.length} achievement` : ''}`} />
          <Certificates />
        </div>
      </section>

      <Contact />
    </div>
  );
}
