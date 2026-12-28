import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({ children, className, delay = 0, y = 24 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ kicker, title, intro }: { kicker: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <Reveal><p className="eyebrow">{kicker}</p></Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-soft">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Magnetic({ children, className = '', strength = 8 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  const move = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translate(${(x * strength).toFixed(2)}px, ${(y * strength).toFixed(2)}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </span>
  );
}

export function SpotlightCard({ children, className = '', tilt = false }: { children: ReactNode; className?: string; tilt?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    if (tilt) {
      el.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * 4.5).toFixed(2)}deg) rotateY(${((px - 0.5) * 5.5).toFixed(2)}deg) translateY(-3px)`;
    }
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`spotlight-card ${tilt ? 'tilt-card' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function Typing({ words, className = '' }: { words: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(() => (reduce ? words[0].length : 0));
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    const complete = count === word.length;
    const timeout = window.setTimeout(() => {
      if (!deleting && complete) {
        setDeleting(true);
      } else if (deleting && count === 0) {
        setDeleting(false);
        setIndex(i => (i + 1) % words.length);
      } else {
        setCount(c => c + (deleting ? -1 : 1));
      }
    }, !deleting && complete ? 1600 : deleting ? 32 : 68);
    return () => window.clearTimeout(timeout);
  }, [count, deleting, index, reduce, words]);

  return (
    <span className={className} aria-label={words.join(', ')}>
      <span aria-hidden="true">{reduce ? words.join(' / ') : words[index % words.length].slice(0, count)}</span>
      {!reduce && <span aria-hidden="true" className="caret ml-0.5 text-violet">|</span>}
    </span>
  );
}

export function AvatarBubble({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`relative rounded-2xl border border-line bg-panel/95 px-4 py-3 text-sm leading-relaxed text-ink shadow-[0_18px_50px_-20px_rgb(139_92_246_/_0.55)] backdrop-blur-xl ${className}`}>
      {text}
      <span aria-hidden="true" className="absolute -bottom-1.5 left-8 h-3 w-3 rotate-45 border-b border-r border-line bg-panel" />
    </div>
  );
}
