import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, BrainCircuit, Code2, Globe, Wrench } from 'lucide-react';
import { projects, skills } from '../config';
import { EASE, SectionHeading } from './ui';

const categoryIcons = [Code2, BarChart3, BrainCircuit, Globe, Wrench];

const shortNames: Record<string, string> = {
  'Exploratory Data Analysis': 'EDA',
  'Data Visualization': 'Data Viz',
  'Machine Learning': 'ML',
  'Deep Learning': 'DL',
  'Generative AI': 'Gen AI',
  'Tailwind CSS': 'Tailwind',
  JavaScript: 'JS',
  TypeScript: 'TS',
};

type Props = {
  category: string;
  onCategoryChange: (name: string) => void;
  onOpenCaseStudy: (repo: string) => void;
};

export default function Skills({ category, onCategoryChange, onOpenCaseStudy }: Props) {
  const activeIndex = Math.max(0, skills.findIndex(([name]) => name === category));
  const [activeName, items] = skills[activeIndex];
  const [selectedTech, setSelectedTech] = useState(items[0]);
  const Icon = categoryIcons[activeIndex] ?? Code2;

  useEffect(() => {
    setSelectedTech(items[0]);
    // Reset the highlighted technology whenever the category changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeName]);

  const count = items.length;
  const nodes = items.map((name, i) => {
    const angle = ((-90 + (360 / count) * i) * Math.PI) / 180;
    return { name, x: 50 + Math.cos(angle) * 39, y: 50 + Math.sin(angle) * 39 };
  });

  const related = projects.filter(p => p.show && p.tech.some(t => t.toLowerCase() === selectedTech.toLowerCase()));

  return (
    <section id="skills" data-section className="section-shell scroll-mt-24">
      <div className="container-pro">
        <SectionHeading
          kicker="Skill universe"
          title="Tools I use to turn data into decisions."
          intro="Pick a category or a technology to see the work it connects to. No made-up percentages — just the tools and where they show up."
        />

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="min-w-0">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0" role="group" aria-label="Skill categories">
              {skills.map(([name, list], i) => {
                const CatIcon = categoryIcons[i] ?? Code2;
                const active = activeName === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => onCategoryChange(name)}
                    aria-pressed={active}
                    className={`relative flex shrink-0 items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition duration-200 lg:w-full ${
                      active ? 'border-violet/60 bg-violet/10 text-ink' : 'border-line bg-panel/40 text-soft hover:border-violet/40 hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skill-category"
                        className="absolute inset-0 -z-10 rounded-xl bg-violet/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${active ? 'border-violet/40 bg-violet/15 text-violet-soft' : 'border-line bg-obsidian/60 text-soft'}`}>
                      <CatIcon size={15} aria-hidden="true" />
                    </span>
                    <span className="whitespace-nowrap font-medium lg:whitespace-normal">{name}</span>
                    <span className="ml-auto hidden pl-3 font-mono text-[11px] text-soft lg:inline">{list.length}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-2 lg:hidden" aria-label={`${activeName} technologies`}>
              {items.map(name => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedTech(name)}
                  aria-pressed={selectedTech === name}
                  className={`rounded-lg border px-2.5 py-1.5 text-sm transition ${
                    selectedTech === name ? 'border-violet bg-violet font-semibold text-obsidian' : 'border-line bg-panel/50 text-violet-soft hover:border-violet/50'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-panel/60 p-5 backdrop-blur-xl" aria-live="polite">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow">{activeName}</p>
                  <h3 className="mt-1.5 text-xl font-bold text-ink">{selectedTech}</h3>
                </div>
                <span className="chip shrink-0">{count} in {activeName === 'AI and Machine Learning' ? 'AI & ML' : activeName}</span>
              </div>
              {related.length > 0 ? (
                <>
                  <p className="mt-4 text-sm text-soft">Showcased in:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {related.map(p => (
                      <button
                        key={p.repo}
                        type="button"
                        onClick={() => onOpenCaseStudy(p.repo)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-obsidian/60 px-3 py-1.5 text-sm text-ink transition hover:border-violet/60 hover:text-violet-soft"
                      >
                        {p.title} <ArrowUpRight size={14} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-soft">
                  {selectedTech} is part of the {activeName.toLowerCase()} toolkit and is not tied to one featured project yet.
                </p>
              )}
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[540px] lg:block">
            <div aria-hidden="true" className="absolute inset-[18%] rounded-full bg-violet/10 blur-3xl" />
            <div className="relative aspect-square w-full">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute inset-[11%] rounded-full border border-line/80" />
                <div className="absolute inset-[27%] rounded-full border border-dashed border-line/70" />
                <div className="absolute inset-[42%] rounded-full border border-violet/20" />
              </div>

              <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
                {nodes.map(node => (
                  <line
                    key={node.name}
                    x1="50"
                    y1="50"
                    x2={node.x}
                    y2={node.y}
                    stroke={selectedTech === node.name ? 'rgba(196,181,253,0.6)' : 'rgba(196,181,253,0.16)'}
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>

              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <div className="flex h-24 w-24 flex-col items-center justify-center gap-1.5 rounded-full border border-violet/40 bg-panel/90 shadow-[0_0_55px_-8px_rgb(139_92_246_/_0.7)] backdrop-blur-xl">
                  <Icon size={22} className="text-violet-soft" aria-hidden="true" />
                  <span className="max-w-[76px] truncate text-center text-xs font-medium text-ink" title={selectedTech}>
                    {shortNames[selectedTech] ?? selectedTech}
                  </span>
                </div>
              </div>

              {nodes.map((node, i) => {
                const active = selectedTech === node.name;
                return (
                  <div key={`${activeName}-${node.name}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${node.x}%`, top: `${node.y}%` }}>
                    <motion.button
                      type="button"
                      onClick={() => setSelectedTech(node.name)}
                      aria-pressed={active}
                      title={node.name}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05, duration: 0.35, ease: EASE }}
                      className={`rounded-full border px-3 py-1.5 text-sm font-medium shadow-lg backdrop-blur transition duration-200 hover:scale-105 ${
                        active
                          ? 'border-violet bg-violet text-obsidian shadow-[0_0_24px_-4px_rgb(139_92_246_/_0.8)]'
                          : 'border-line bg-panel/85 text-ink hover:border-violet/60'
                      }`}
                    >
                      <span
                        className="float-soft inline-flex items-center gap-1.5 whitespace-nowrap"
                        style={{ animationDelay: `${i * 0.35}s`, animationDuration: `${4.6 + (i % 3) * 0.7}s` }}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-obsidian' : 'bg-violet-soft'}`} aria-hidden="true" />
                        {shortNames[node.name] ?? node.name}
                      </span>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
