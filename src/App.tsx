import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Download, ArrowRight, ExternalLink, Eye, GraduationCap, School, BookOpen, FileText, FlaskConical } from 'lucide-react';
import Nav from './Nav';
import { ScrollBar, Typing, useEffects } from './fx';
import Certificates from './Certificates';
import ContactForm from './ContactForm';
import { profile, skills, projects, experience, papers, education } from './config';

const rise = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };
const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <motion.section {...rise} viewport={{ once: true, amount: 0.05 }} id={id} className="scroll-mt-16 py-20">
    <h2 className="mb-8 text-3xl sm:text-5xl">{title}</h2>{children}
  </motion.section>
);
const Hi = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-teal">{children}</strong>;
const bars = [35, 52, 44, 68, 60, 82, 95];
const Chart = ({ seed = 0, tall = false }) => (
  <div aria-hidden className={`flex items-end gap-2 border-b border-line ${tall ? 'h-64' : 'mb-5 h-20'}`}>
    {bars.map((_, i) => (
      <motion.span key={i} className="flex-1 rounded-t bg-gradient-to-t from-teal/10 to-teal"
        initial={{ height: 0 }} whileInView={{ height: bars[(i + seed * 3) % 7] + '%' }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} />
    ))}
  </div>
);
const shown = projects.filter(p => p.show);

const roles = ['Data Analytics', 'Product Analytics', 'AI & ML'];

export default function App() {
  useEffects();
  const hero = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay } });
  return (
    <div>
      <ScrollBar />
      <div aria-hidden className="pointer-events-none fixed inset-0" style={{ background: 'radial-gradient(420px at var(--x,70%) var(--y,30%), #2DD4BF14, transparent)' }} />
      <Nav />
      <main className="relative mx-auto max-w-6xl px-5">
        <header id="top" className="grid min-h-[88vh] items-center gap-10 py-16 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <motion.p {...hero(0)} className="font-mono text-sm text-teal"><span className="pulse inline-block">●</span> Open to opportunities</motion.p>
            <motion.h1 {...hero(0.1)} className="my-5 text-5xl uppercase leading-none sm:text-7xl lg:text-8xl">Amritanshu<br /><span className="text-teal">Mishra</span></motion.h1>
            <motion.p {...hero(0.2)} className="h-6 font-mono text-sky"><Typing words={roles} /></motion.p>
            <motion.p {...hero(0.3)} className="my-6 max-w-xl text-soft">{profile.intro}</motion.p>
            <motion.div {...hero(0.4)} className="flex flex-wrap gap-3">
              <a className="btn magnet bg-teal font-semibold text-bg" href="#projects">Explore My Work <ArrowRight size={16} /></a>
              <a className="btn" href={profile.github}><Github size={16} />GitHub</a>
              <a className="btn" href={profile.linkedin}><Linkedin size={16} />LinkedIn</a>
              <a className="btn" href={`https://drive.google.com/file/d/${profile.resumeId}/view`} target="_blank" rel="noopener noreferrer"><Eye size={16} />View Resume</a>
              <a className="btn" href={`https://drive.google.com/uc?export=download&id=${profile.resumeId}`}><Download size={16} />Download Resume</a>
            </motion.div>
          </div>
          <div className="float">
            <Chart tall />
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[[shown.length, 'projects'], [experience.length, 'internships'], [3, 'job simulations']].map(([n, l]) => (
                <p key={l} className="font-mono text-xs text-soft"><b className="block font-head text-3xl text-ink">{n}</b>{l}</p>
              ))}
            </div>
          </div>
        </header>

        <Section id="about" title="About Me">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="space-y-5 leading-relaxed text-soft">
              <p className="font-head text-2xl leading-snug text-ink">I'm Amritanshu Mishra, a final-year Computer Science and Engineering student at CMR Technical Campus, Hyderabad, with a strong interest in <Hi>Data Analytics</Hi>, <Hi>Product Analytics</Hi> and <Hi>Artificial Intelligence</Hi>.</p>
              <p>I enjoy working with data, uncovering meaningful patterns and transforming insights into practical solutions. Through my internships and projects, I have gained hands-on experience in <Hi>data analysis</Hi>, <Hi>machine learning</Hi>, <Hi>predictive modelling</Hi> and application development.</p>
              <p>Beyond the technical aspects, I'm interested in understanding how products work, identifying opportunities for improvement and connecting technology with <Hi>business needs</Hi>.</p>
              <p>I'm currently exploring opportunities where I can apply my analytical and technical skills, solve real-world problems and contribute to meaningful, data-driven products.</p>
            </div>
            <div>
              <h3 className="mb-5 text-xl">Education</h3>
              <ol className="border-l border-teal/50">
                {education.map(([school, course, note, cgpa], i) => {
                  const Icon = [GraduationCap, School, BookOpen][i];
                  return (
                    <li key={course} className="relative pb-7 pl-8">
                      <span className="absolute -left-4 top-0 marker rounded-full border border-teal bg-bg p-1.5 text-teal"><Icon size={18} aria-hidden /></span>
                      <h4 className="font-head font-bold">{school}</h4>
                      <p className="text-sm text-soft">{course}<br />{note}</p>
                      {cgpa && <p className="mt-2 inline-block rounded border border-teal px-3 py-1 font-head text-lg font-bold text-teal">CGPA {cgpa}</p>}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(([t, list]) => (
              <div key={t} className="card"><h3 className="mb-4">{t}</h3><div className="flex flex-wrap gap-2">{list.map(s => <span key={s} className="tag">{s}</span>)}</div></div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Featured Projects">
          <div className="grid gap-4 md:grid-cols-6">
            {shown.map((p, i) => (
              <article key={p.repo} className={`card tilt ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
                <div className="thumb"><Chart seed={i + 1} /></div>
                <p className="font-mono text-xs text-sky">{p.category}</p>
                <h3 className="my-2 text-xl">{p.title}</h3>
                <p className="mb-4 text-sm text-soft">{p.text}</p>
                <div className="mb-4 flex flex-wrap gap-2">{p.tech.map(s => <span key={s} className="tag">{s}</span>)}</div>
                <div className="flex gap-4 text-sm text-teal">
                  <a className="btn" href={p.code}><Github size={15} />GitHub</a>
                  {p.demo && <a className="btn" href={p.demo}><ExternalLink size={15} />Live demo</a>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Internship Experience">
          <ol className="border-l border-teal/50">
            {experience.map(([org, role, when]) => (
              <li key={org} className="relative pb-8 pl-7 before:absolute before:-left-[5px] before:top-2 before:h-2.5 before:w-2.5 before:rounded-full before:bg-teal before:shadow-[0_0_12px_#2DD4BF]">
                <p className="font-mono text-xs text-soft">{when}</p><h3 className="text-xl">{org}</h3><p className="text-soft">{role}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="research" title="Research & Publications">
          <div className="grid gap-4 md:grid-cols-2">
            {papers.map((r, i) => {
              const Icon = i ? FlaskConical : FileText;
              return (
                <article key={r.title} className="card flex flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <Icon className="text-sky" aria-hidden />
                    <span className={`glow rounded-full border px-3 py-1 font-mono text-xs ${r.link ? 'border-green-400 text-green-400' : 'border-amber-400 text-amber-400'}`}>● {r.status}</span>
                  </div>
                  <h3 className="mb-3 text-xl">{r.title}</h3>
                  <p className="mb-2 font-mono text-xs text-sky">{r.venue}</p>
                  <p className="mb-5 text-sm text-soft">{r.text}</p>
                  {r.link && (
                    <div className="mt-auto flex flex-wrap gap-3">
                      <a className="btn" href={r.link} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} />View Published Paper</a>
                      <a className="btn" href={r.link} download target="_blank" rel="noopener noreferrer"><Download size={15} />Download PDF</a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="certifications" title="Certifications"><Certificates /></Section>

        <Section id="contact" title="Have an Opportunity? Let's Connect.">
          <p className="mb-8 max-w-2xl text-soft">I'm open to internships, full-time opportunities and professional collaborations in Data Analytics, Product Analytics and AI/ML. Feel free to reach out to discuss opportunities, projects or ideas.</p>
          <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
            <div className="card space-y-4">
              <h3 className="text-xl">{profile.name}</h3>
              <a className="flex items-center gap-3 break-all hover:text-teal" href={'mailto:' + profile.email}><Mail size={18} />{profile.email}</a>
              <p className="flex items-center gap-3"><MapPin size={18} />{profile.location}</p>
              <a className="flex items-center gap-3 hover:text-teal" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} />GitHub</a>
              <a className="flex items-center gap-3 hover:text-teal" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} />LinkedIn</a>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-soft">© 2026 Amritanshu Mishra</footer>
    </div>
  );
}
