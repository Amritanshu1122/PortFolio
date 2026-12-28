import type { ReactNode } from 'react';
import { GraduationCap, MapPin, Briefcase, Target } from 'lucide-react';
import { profile, resume, roles } from '../config';
import { Reveal, SectionHeading, SpotlightCard } from './ui';

const Hi = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-violet-soft">{children}</strong>;

const facts = [
  { icon: MapPin, label: 'Based in', value: profile.location },
  { icon: Target, label: 'Focus', value: roles.join(', ') },
  { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE, Final Year — CMR Technical Campus, Hyderabad · CGPA 7.6/10' },
  { icon: Briefcase, label: 'Status', value: 'Open to internships & full-time opportunities' },
];

export default function About() {
  return (
    <section id="about" data-section className="section-shell scroll-mt-24">
      <div className="container-pro">
        <SectionHeading kicker="About" title="Data-minded. Product-focused." />

        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
          <Reveal className="space-y-5">
            <p className="font-head text-xl leading-snug text-ink sm:text-2xl">
              I&apos;m Amritanshu Mishra, a final-year Computer Science and Engineering student at CMR Technical Campus, Hyderabad, with a strong interest in <Hi>Data Analytics</Hi>, <Hi>Product Analytics</Hi> and <Hi>Artificial Intelligence</Hi>.
            </p>
            <p className="leading-relaxed text-soft">
              I enjoy working with data, uncovering meaningful patterns and transforming insights into practical solutions. Through my internships and projects, I have gained hands-on experience in <Hi>data analysis</Hi>, <Hi>machine learning</Hi>, <Hi>predictive modelling</Hi> and application development.
            </p>
            <p className="leading-relaxed text-soft">
              Beyond the technical aspects, I&apos;m interested in understanding how products work, identifying opportunities for improvement and connecting technology with <Hi>business needs</Hi>.
            </p>
            <p className="leading-relaxed text-soft">
              I&apos;m currently exploring opportunities where I can apply my analytical and technical skills, solve real-world problems and contribute to meaningful, data-driven products.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['Data Analysis', 'Machine Learning', 'Predictive Modelling', 'Application Development'].map(skill => (
                <span key={skill} className="tech-chip">{skill}</span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard className="glass rounded-2xl p-5 sm:p-6">
              <p className="eyebrow">At a glance</p>
              <dl className="mt-5 space-y-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-3.5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-obsidian/60 text-violet-soft">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-soft">{label}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <a href={resume.view} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 w-full">
                View resume
              </a>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
