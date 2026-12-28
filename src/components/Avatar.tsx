import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { X } from 'lucide-react';
import { avatarGuide, avatarPoses, type AvatarPose } from '../lib/avatar';
import { AvatarBubble, EASE } from './ui';

const reactions: AvatarPose[] = ['thumbsup', 'present', 'point', 'think'];
const quips = [
  'Nice to meet you! There is plenty to explore below.',
  'Every project on this page has a case study — click in.',
  'Data, products and a little machine learning. That is what I enjoy.',
  'Try Ctrl + K to jump anywhere in the portfolio.',
];

export function HeroAvatar({ introDone }: { introDone: boolean }) {
  const reduce = useReducedMotion();
  const [pose, setPose] = useState<AvatarPose>('main');
  const [quipIndex, setQuipIndex] = useState(-1);
  const [reactionIndex, setReactionIndex] = useState(0);
  const controls = useAnimationControls();
  const revertTimer = useRef<number | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 70, damping: 18, mass: 0.5 });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [-9, 9]), { stiffness: 70, damping: 18, mass: 0.5 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 70, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 70, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my, reduce]);

  useEffect(() => () => {
    if (revertTimer.current) window.clearTimeout(revertTimer.current);
  }, []);

  const react = () => {
    setPose(reactions[reactionIndex % reactions.length]);
    setReactionIndex(i => i + 1);
    setQuipIndex(i => (i + 1) % quips.length);
    if (!reduce) {
      void controls.start({
        scale: [1, 1.035, 0.985, 1],
        rotate: [0, -1.1, 1.1, 0],
        transition: { duration: 0.55, ease: 'easeInOut' },
      });
    }
    if (revertTimer.current) window.clearTimeout(revertTimer.current);
    revertTimer.current = window.setTimeout(() => setPose('main'), 2400);
  };

  const message = quipIndex < 0 ? avatarGuide.top.message : quips[quipIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
      className="relative mx-auto w-full max-w-[460px] select-none"
    >
      <div aria-hidden="true" className="absolute inset-x-10 bottom-16 top-28 -z-10 rounded-full bg-violet/20 blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-ring ring-spin h-[300px] w-[300px]" />
        <div className="hero-ring ring-spin-reverse ring-dashed hidden h-[430px] w-[430px] sm:block" />
        <div className="hero-ring ring-spin hidden h-[540px] w-[540px] lg:block" />
        <div className="absolute bottom-4 left-1/2 h-12 w-64 -translate-x-1/2 rounded-[100%] bg-violet/25 blur-2xl" />
        {[
          { left: '14%', top: '34%', size: 4, duration: 9, delay: 0 },
          { left: '82%', top: '28%', size: 3, duration: 11, delay: 1.5 },
          { left: '72%', top: '66%', size: 5, duration: 8, delay: 0.6 },
          { left: '22%', top: '70%', size: 3, duration: 10, delay: 2.2 },
          { left: '46%', top: '12%', size: 2, duration: 12, delay: 1 },
        ].map((p, i) => (
          <span
            key={i}
            className="particle hidden sm:block"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={quipIndex}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mb-4 w-full max-w-[320px] self-start sm:self-end"
            role="status"
            aria-live="polite"
          >
            <AvatarBubble text={message} />
          </motion.div>
        </AnimatePresence>

        <motion.div
          style={{ x, y, rotateX, rotateY, transformPerspective: 1200 }}
          className="flex w-full justify-center will-change-transform"
        >
          <motion.button
            type="button"
            onClick={react}
            animate={controls}
            aria-label="Amritanshu's avatar — click to make it react"
            className="group relative block cursor-pointer rounded-3xl"
          >
            <div className="relative flex h-[clamp(300px,48vh,500px)] items-end justify-center">
              <AnimatePresence initial={false}>
                <motion.img
                  key={pose}
                  src={avatarPoses[pose].src}
                  width={avatarPoses[pose].w}
                  height={avatarPoses[pose].h}
                  alt={avatarPoses[pose].alt}
                  draggable={false}
                  decoding="async"
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.34, ease: EASE }}
                  style={{ x: '-50%' }}
                  className="absolute bottom-0 left-1/2 h-full w-auto max-w-none object-contain drop-shadow-[0_30px_55px_rgb(139_92_246_/_0.28)] transition-[filter] duration-300 group-hover:drop-shadow-[0_34px_65px_rgb(139_92_246_/_0.42)]"
                />
              </AnimatePresence>
            </div>
          </motion.button>
        </motion.div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-soft">Click the avatar</p>
      </div>
    </motion.div>
  );
}

export function AvatarCompanion({ active, hidden = false }: { active: string; hidden?: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [reaction, setReaction] = useState<AvatarPose | null>(null);
  const reactionTimer = useRef<number | null>(null);
  const guide = avatarGuide[active] ?? avatarGuide.about;
  const visible = !hidden && !dismissed && active !== 'top' && active !== '';

  useEffect(() => {
    if (!visible) return;
    setReaction(null);
    setPinned(false);
    setBubble(false);
  }, [active, visible]);

  useEffect(() => () => {
    if (reactionTimer.current) window.clearTimeout(reactionTimer.current);
  }, []);

  const poke = () => {
    const options: AvatarPose[] = ['thumbsup', 'present', 'think'];
    setReaction(options[Math.floor(Math.random() * options.length)]);
    setPinned(true);
    setBubble(true);
    if (reactionTimer.current) window.clearTimeout(reactionTimer.current);
    reactionTimer.current = window.setTimeout(() => setReaction(null), 2000);
  };

  const show = () => setBubble(true);
  const hide = () => {
    if (!pinned) setBubble(false);
  };

  const pose = reaction ?? guide.pose;

  return (
    <div className="pointer-events-none fixed bottom-6 left-3 z-40 hidden lg:block">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="pointer-events-auto relative flex flex-col items-start"
            onPointerEnter={show}
            onPointerLeave={hide}
          >
            <AnimatePresence>
              {bubble && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="relative mb-3 ml-1 max-w-[270px] rounded-2xl rounded-bl-md border border-line bg-panel/95 px-4 py-3 shadow-[0_18px_50px_-20px_rgb(139_92_246_/_0.55)] backdrop-blur-xl"
                >
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-soft">{guide.label}</p>
                  <p className="text-sm leading-relaxed text-ink" role="status" aria-live="polite">{guide.message}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setDismissed(true);
                      setBubble(false);
                    }}
                    aria-label="Hide avatar guide"
                    className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border border-line bg-panel text-soft transition hover:text-ink"
                  >
                    <X size={12} aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={poke}
              onFocus={show}
              onBlur={hide}
              aria-label={`Amritanshu's avatar — ${guide.label}. Click for a message and a reaction`}
              aria-expanded={bubble}
              className="group relative flex items-end rounded-2xl"
            >
              <span aria-hidden="true" className="absolute inset-x-2 bottom-0 h-16 rounded-full bg-violet/30 blur-2xl transition duration-300 group-hover:bg-violet/50" />
              <span className="relative block h-24 w-20">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={pose}
                    src={avatarPoses[pose].src}
                    alt=""
                    draggable={false}
                    decoding="async"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    style={{ x: '-50%' }}
                    className="float-soft absolute bottom-0 left-1/2 h-full w-auto max-w-none object-contain drop-shadow-[0_16px_30px_rgb(139_92_246_/_0.35)]"
                  />
                </AnimatePresence>
              </span>
            </button>
            {!bubble && (
              <span className="ml-1 mt-1 rounded-full border border-line bg-panel/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-soft">
                {guide.label}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
