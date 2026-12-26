import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-teal" />;
}

export function Typing({ words }: { words: string[] }) {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false);
  useEffect(() => {
    if (still()) return;
    const full = n === words[i].length;
    const t = setTimeout(() => {
      if (!del && full) setDel(true);
      else if (del && n === 0) { setDel(false); setI((i + 1) % words.length); }
      else setN(n + (del ? -1 : 1));
    }, !del && full ? 1400 : del ? 35 : 70);
    return () => clearTimeout(t);
  }, [i, n, del, words]);
  return <span aria-label={words.join(', ')}>{still() ? words.join(' | ') : words[i].slice(0, n)}<span aria-hidden className="caret">|</span></span>;
}

export function useEffects() {
  useEffect(() => {
    if (still()) return;
    const seen = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, k) => {
      const el = e.target as HTMLElement;
      el.style.animationDelay = k * 90 + 'ms';
      el.classList.replace('wait', 'in');
      seen.unobserve(el);
    }), { threshold: 0.15 });
    document.querySelectorAll('main section h2, main section .card:not(.cert), main section li').forEach(el => { el.classList.add('wait'); seen.observe(el); });

    let last: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const root = document.documentElement.style;
      root.setProperty('--x', e.clientX + 'px');
      root.setProperty('--y', e.clientY + 'px');
      root.setProperty('--gx', (e.clientX / innerWidth - 0.5) * 14 + 'px');
      root.setProperty('--gy', (e.clientY / innerHeight - 0.5) * 14 + 'px');
      const el = (e.target as Element).closest<HTMLElement>('.card, .magnet');
      if (last && last !== el) last.style.transform = '';
      last = el;
      if (!el) return;
      const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', px * 100 + '%');
      el.style.setProperty('--my', py * 100 + '%');
      if (el.matches('.magnet')) el.style.transform = `translate(${(px - 0.5) * 8}px, ${(py - 0.5) * 6}px)`;
      else if (el.matches('.tilt')) el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 5}deg) translateY(-4px)`;
    };
    addEventListener('pointermove', move);
    return () => { removeEventListener('pointermove', move); seen.disconnect(); };
  }, []);
}
