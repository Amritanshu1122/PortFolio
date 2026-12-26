import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUp } from 'lucide-react';

const ids = ['about', 'skills', 'projects', 'experience', 'research', 'certifications', 'contact'];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [down, setDown] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setDown(scrollY > 600);
      let cur = '';
      ids.forEach(id => { if ((document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < 200) cur = id; });
      setActive(cur);
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  const links = ids.map(id => (
    <a key={id} href={'#' + id} onClick={() => setOpen(false)} aria-current={active === id}
      className={`capitalize hover:text-teal ${active === id ? 'text-teal' : 'text-soft'}`}>{id}</a>
  ));
  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-bg/95">
      <div className="mx-auto flex max-w-6xl items-center gap-5 px-5 py-3 text-sm">
        <a href="#top" aria-label="Home" className="mr-auto rounded border border-teal px-2 py-1 font-head text-lg font-bold">A<span className="text-teal">M</span></a>
        <div className="hidden gap-5 lg:flex">{links}</div>
        <a href="#contact" className="btn magnet">Hire Me</a>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
            <div className="flex flex-col gap-3 px-5 pb-4">{links}</div>
          </motion.div>
        )}
      </AnimatePresence>
      {down && <a href="#top" aria-label="Back to top" className="btn pop fixed bottom-5 right-5 bg-card"><ArrowUp size={18} /></a>}
    </nav>
  );
}
