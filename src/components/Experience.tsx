import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { BarChart3, BookOpen, GraduationCap, LineChart, School, ShieldCheck, Sparkles } from 'lucide-react';
import { education, experience } from '../config';
import { EASE, Reveal, SectionHeading } from './ui';

const orgIcons = [LineChart, ShieldCheck, BarChart3, Sparkles];
const eduIcons = [GraduationCap, School, BookOpen];

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 85%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experience" data-section className="section-shell scroll-mt-24">
      <div className="container-pro">
        <SectionHeading
          kicker="Journey"
          title="Experience & education"
          intro="Internships where I put analytics and AI into practice, followed by the academic milestones behind them."
        />

        <div ref={timelineRef} className="relative pl-9">
          <div aria-hidden="true" className="absolute bottom-3 left-[11px] top-3 w-px bg-line" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-3 left-[11px] top-3 w-px origin-top bg-gradient-to-b from-violet-soft via-violet to-violet/30"
          />

          <ol className="space-y-5">
            {experience.map(([org, role, when], i) => {
              const Icon = orgIcons[i % orgIcons.length];
              return (
                <motion.li
                  key={org}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
                  className="relative"
                >
                  <span aria-hidden="true" className="absolute -left-9 top-6 grid h-6 w-6 place-items-center rounded-full border border-violet/50 bg-obsidian">
                    <span className="h-2 w-2 rounded-full bg-violet-soft shadow-[0_0_10px_#8B5CF6]" />
                  </span>
                  <div className="glass rounded-2xl p-5 transition duration-300 hover:border-violet/40 sm:p-6">
                    <div className="flex flex-wrap items-center gap-3.5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-obsidian/60 text-violet-soft">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-violet-soft">{when}</p>
                        <h3 className="mt-0.5 text-lg font-bold text-ink sm:text-xl">{org}</h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-soft sm:text-base">{role}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div id="education" data-section className="scroll-mt-28 pt-16 sm:pt-20">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-panel/60 text-violet-soft">
                <GraduationCap size={18} aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-bold text-ink sm:text-3xl">Education</h3>
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3">
            {education.map(([school, course, note, cgpa], i) => {
              const Icon = eduIcons[i % eduIcons.length];
              return (
                <Reveal key={course} delay={i * 0.08}>
                  <article className="glass flex h-full flex-col rounded-2xl p-5 transition duration-300 hover:border-violet/40 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-obsidian/60 text-violet-soft">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      {cgpa && (
                        <span className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 font-mono text-xs text-violet-soft">CGPA {cgpa}</span>
                      )}
                    </div>
                    <h4 className="mt-4 text-lg font-bold leading-snug text-ink">{school}</h4>
                    <p className="mt-1 text-sm text-ink">{course}</p>
                    <p className="mt-1 text-sm text-soft">{note}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
