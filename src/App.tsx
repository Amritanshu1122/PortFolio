import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ArrowUp, X } from 'lucide-react';
import avatarAssistant from './assets/avatar-thumbsup.webp';
import { skills } from './config';
import { useActiveSection } from './lib/hooks';
import About from './components/About';
import { AvatarCompanion } from './components/Avatar';
import Backdrop from './components/Backdrop';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Nav from './components/Nav';
import Projects from './components/Projects';
import RecruiterView from './components/RecruiterView';
import Research from './components/Research';
import Skills from './components/Skills';
import { EASE, SectionHeading } from './components/ui';

const CommandPalette = lazy(() => import('./components/CommandPalette'));
const Terminal = lazy(() => import('./components/Terminal'));
const Assistant = lazy(() => import('./components/Assistant'));
const CaseStudyDialog = lazy(() => import('./components/CaseStudyDialog'));

type Mode = 'interactive' | 'recruiter';
const MODE_KEY = 'portfolio:mode';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-violet-soft via-violet to-violet-soft"
    />
  );
}

function CertificationsSection() {
  return (
    <section id="certifications" data-section className="section-shell scroll-mt-24">
      <div className="container-pro">
        <SectionHeading
          kicker="Credentials"
          title="Certifications & achievements"
          intro="Internships, courses, job simulations and an achievement — every credential opens to a preview and download."
        />
        <Certificates />
      </div>
    </section>
  );
}

export default function App() {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      return window.localStorage.getItem(MODE_KEY) === 'recruiter' ? 'recruiter' : 'interactive';
    } catch {
      return 'interactive';
    }
  });
  const isRecruiter = mode === 'recruiter';
  const [loaded, setLoaded] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantReady, setAssistantReady] = useState(false);
  const [caseStudy, setCaseStudy] = useState<string | null>(null);
  const [skillCategory, setSkillCategory] = useState(skills[0][0]);
  const [toast, setToast] = useState('');
  const [showTop, setShowTop] = useState(false);
  const activeSection = useActiveSection(mode);
  const isMac = useMemo(() => typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.platform), []);
  const toastTimer = useRef<number | null>(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    let cancelled = false;
    const finish = () => {
      if (!cancelled) setLoaded(true);
    };
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const paint = new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    Promise.all([fonts, paint]).then(finish).catch(finish);
    const fallback = window.setTimeout(finish, 1000);
    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(MODE_KEY, mode);
    } catch {
      // Preference storage can be unavailable in private browsing; the toggle still works for the session.
    }
    if (modeRef.current === mode) return;
    modeRef.current = mode;
    setAssistantOpen(false);
    setPaletteOpen(false);
    setTerminalOpen(false);
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousBehavior;
  }, [mode]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setAssistantOpen(false);
        setTerminalOpen(false);
        setPaletteOpen(open => !open);
      } else if (event.ctrlKey && (event.key === '`' || event.code === 'Backquote')) {
        event.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen(open => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2400);
  }, []);

  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openPalette = useCallback(() => {
    setAssistantOpen(false);
    setTerminalOpen(false);
    setPaletteOpen(true);
  }, []);
  const closeTerminal = useCallback(() => setTerminalOpen(false), []);
  const openTerminal = useCallback(() => {
    setPaletteOpen(false);
    setAssistantOpen(false);
    setTerminalOpen(true);
  }, []);
  const closeAssistant = useCallback(() => setAssistantOpen(false), []);
  const openAssistant = useCallback(() => {
    setAssistantReady(true);
    setAssistantOpen(true);
  }, []);
  const toggleAssistant = useCallback(() => {
    setAssistantReady(true);
    setAssistantOpen(open => !open);
  }, []);
  const openCaseStudy = useCallback((repo: string) => setCaseStudy(repo), []);
  const closeCaseStudy = useCallback(() => setCaseStudy(null), []);
  const toggleMode = useCallback(() => setMode(current => (current === 'interactive' ? 'recruiter' : 'interactive')), []);
  const selectSkillCategory = useCallback((name: string) => setSkillCategory(name), []);
  const backToTop = useCallback(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Backdrop calm={isRecruiter} />
      <ScrollProgress />
      <Nav mode={mode} active={activeSection} onToggleMode={toggleMode} onOpenPalette={openPalette} />

      <main id="main" tabIndex={-1} className="relative focus:outline-none">
        <AnimatePresence mode="wait" initial={false}>
          {isRecruiter ? (
            <motion.div
              key="recruiter"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <RecruiterView onOpenCaseStudy={openCaseStudy} />
            </motion.div>
          ) : (
            <motion.div
              key="interactive"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <Hero introDone={introDone} />
              <About />
              <Skills category={skillCategory} onCategoryChange={selectSkillCategory} onOpenCaseStudy={openCaseStudy} />
              <Projects onOpenCaseStudy={openCaseStudy} />
              <Experience />
              <Research />
              <CertificationsSection />
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer isMac={isMac} isRecruiter={isRecruiter} onOpenPalette={openPalette} onOpenTerminal={openTerminal} />

      {!isRecruiter && <AvatarCompanion active={activeSection} />}

      <AnimatePresence>
        {showTop && (
          <motion.button
            key="back-to-top"
            type="button"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={backToTop}
            aria-label="Back to top"
            className="icon-btn fixed bottom-[5.75rem] right-4 z-40 bg-panel/90 backdrop-blur sm:right-5"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {!isRecruiter && (
        <button
          type="button"
          onClick={toggleAssistant}
          aria-expanded={assistantOpen}
          aria-label={assistantOpen ? 'Close Ask My AI assistant' : 'Ask My AI — open portfolio assistant'}
          title="Ask My AI"
          className="fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-violet/50 bg-panel shadow-[0_0_40px_-6px_rgb(139_92_246_/_0.7)] transition hover:scale-105 active:scale-95 sm:right-5"
        >
          {assistantOpen ? (
            <X size={22} className="text-ink" aria-hidden="true" />
          ) : (
            <>
              <img src={avatarAssistant} alt="" width={418} height={1000} className="h-full w-full object-cover object-[center_8%]" />
              <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 rounded-full border-2 border-panel bg-violet-soft" />
            </>
          )}
        </button>
      )}

      {!isRecruiter && assistantReady && (
        <Suspense fallback={null}>
          <Assistant open={assistantOpen} onClose={closeAssistant} />
        </Suspense>
      )}

      <AnimatePresence>
        {paletteOpen && (
          <Suspense key="palette" fallback={null}>
            <CommandPalette
              isRecruiter={isRecruiter}
              onClose={closePalette}
              onToggleMode={toggleMode}
              onOpenCaseStudy={openCaseStudy}
              onSelectSkill={selectSkillCategory}
              onOpenTerminal={openTerminal}
              onOpenAssistant={openAssistant}
              onToast={showToast}
            />
          </Suspense>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {terminalOpen && (
          <Suspense key="terminal" fallback={null}>
            <Terminal onClose={closeTerminal} />
          </Suspense>
        )}
      </AnimatePresence>

      {caseStudy && (
        <Suspense fallback={null}>
          <CaseStudyDialog repo={caseStudy} onClose={closeCaseStudy} />
        </Suspense>
      )}

      <AnimatePresence>
        {toast && (
          <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center px-4">
            <motion.p
              key="toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="rounded-full border border-violet/40 bg-panel/95 px-4 py-2 text-sm text-ink shadow-2xl backdrop-blur"
            >
              {toast}
            </motion.p>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence onExitComplete={() => setIntroDone(true)}>
        {!loaded && <Loader key="loader" />}
      </AnimatePresence>
    </>
  );
}
