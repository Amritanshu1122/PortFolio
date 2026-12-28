import { motion } from 'framer-motion';
import { EASE } from './ui';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian"
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="relative grid h-24 w-24 place-items-center rounded-2xl border border-violet/40 bg-panel/80 font-head text-3xl font-bold text-ink shadow-[0_0_90px_-10px_rgb(139_92_246_/_0.65)]"
        >
          <span>A<span className="text-violet-soft">M</span></span>
          <motion.span
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl border border-violet/20"
            animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.4 }}
          className="mt-6 font-mono text-[11px] uppercase tracking-[0.35em] text-soft"
        >
          Amritanshu Mishra
        </motion.p>
        <div className="mt-5 h-px w-40 overflow-hidden bg-line">
          <motion.span
            className="block h-full w-1/2 bg-gradient-to-r from-transparent via-violet to-violet-soft"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
      <span className="sr-only" role="status">Loading portfolio</span>
    </motion.div>
  );
}
