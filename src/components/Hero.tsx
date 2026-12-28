import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile, resume, roles, stats } from '../config';
import { HeroAvatar } from './Avatar';
import { EASE, Magnetic, Typing } from './ui';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };
const lineMask = { hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.8, ease: EASE } } };

export default function Hero({ introDone }: { introDone: boolean }) {
  return (
    <section id="top" data-section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20">
      <div className="container-pro grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <motion.div variants={container} initial="hidden" animate={introDone ? 'show' : 'hidden'}>
          <motion.div variants={item} className="flex flex-wrap items-center gap-2.5">
            <span className="chip border-violet/30 bg-violet/10 text-violet-soft">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-violet-soft" aria-hidden="true" />
              Open to opportunities
            </span>
            <span className="chip">B.Tech CSE · Final Year</span>
          </motion.div>

          <motion.p variants={item} className="mt-6 font-mono text-xs uppercase tracking-[0.28em] text-soft">Hello, I&apos;m</motion.p>
          <h1 className="mt-2 font-head text-[clamp(2.9rem,8.6vw,6.4rem)] font-bold leading-[0.92] tracking-[-0.035em] text-ink">
            <span className="block overflow-hidden pb-1">
              <motion.span variants={lineMask} className="block">Amritanshu</motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                variants={lineMask}
                className="block bg-gradient-to-r from-violet-soft via-violet to-violet-soft bg-clip-text text-transparent"
              >
                Mishra
              </motion.span>
            </span>
          </h1>

          <motion.p variants={item} className="mt-3 min-h-6 font-mono text-sm text-violet-soft sm:text-base">
            <Typing words={roles} />
          </motion.p>
          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-soft sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="btn-primary">View Projects <ArrowRight size={16} aria-hidden="true" /></a>
            </Magnetic>
            <Magnetic>
              <a href={resume.download} className="btn-outline"><Download size={16} aria-hidden="true" />Download Resume</a>
            </Magnetic>
            <a href="#contact" className="btn-quiet">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
          </motion.div>

          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-soft transition hover:text-ink">
              <Github size={16} aria-hidden="true" />GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-soft transition hover:text-ink">
              <Linkedin size={16} aria-hidden="true" />LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-soft transition hover:text-ink">
              <Mail size={16} aria-hidden="true" />Email
            </a>
            <a href={resume.view} target="_blank" rel="noopener noreferrer" className="text-soft underline decoration-line underline-offset-4 transition hover:text-ink">
              View resume
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line/70 pt-6">
            {[[stats.projects, 'Projects'], [stats.internships, 'Internships'], [stats.papers, 'Research papers']].map(([value, label]) => (
              <div key={label} className="flex flex-col">
                <dt className="text-sm text-soft">{label}</dt>
                <dd className="order-first font-head text-3xl font-bold text-ink">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <HeroAvatar introDone={introDone} />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-soft">Scroll</span>
        <span className="scroll-cue-line" />
      </div>
    </section>
  );
}
