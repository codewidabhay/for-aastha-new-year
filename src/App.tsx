import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { WaxSealIntro } from './components/WaxSealIntro';
import { SoundToggle } from './components/SoundToggle';
import { HeroChapter } from './components/HeroChapter';
import { LetterChapter } from './components/LetterChapter';
import { MemoriesChapter } from './components/MemoriesChapter';
import { WishesChapter } from './components/WishesChapter';
import { AasthaWishBlock } from './components/AasthaWishBlock';
import { FinaleChapter } from './components/FinaleChapter';
import { AmbientCanvas } from './components/AmbientCanvas';
import { ArrowLeft } from 'lucide-react';
import {
  pauseApocalypseSong,
  resumeApocalypseSong,
  startApocalypseSong,
  stopApocalypseSong,
} from './lib/audio';

const CHAPTERS = [
  { id: 'hero', label: 'Arrival' },
  { id: 'letter', label: 'The Note' },
  { id: 'memories', label: 'Frames' },
  { id: 'wishes', label: 'Promises' },
  { id: 'your-wish', label: 'Your Wish' },
  { id: 'finale', label: 'Finale' },
];

export default function App() {
  const [opened, setOpened] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeChapter, setActiveChapter] = useState('hero');
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Gently shifting ambient radial blooms linked to scroll progress
  const bloomOneY = useTransform(scrollYProgress, [0, 1], ['0%', '42%']);
  const bloomOneX = useTransform(scrollYProgress, [0, 0.5, 1], ['-8%', '10%', '-4%']);
  const bloomTwoY = useTransform(scrollYProgress, [0, 1], ['8%', '-28%']);
  const bloomTwoX = useTransform(scrollYProgress, [0, 0.5, 1], ['8%', '-12%', '6%']);

  // Always start from the very top (disable browser scroll restoration on reload)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  // Initialize Lenis smooth scroll after the envelope unseals
  useEffect(() => {
    if (!opened) {
      document.documentElement.style.overflow = 'hidden';
      return;
    }

    document.documentElement.style.overflow = '';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.scrollTo(0, { immediate: true });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [opened]);

  // Track active chapter for subtle right-edge indicator dots
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.05 }
    );

    CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleUnseal = () => {
    // Always jump cleanly to the top before revealing the letter page
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    // Called synchronously inside click/Enter handler so browser permits audio autoplay
    setSoundEnabled(true);
    void startApocalypseSong();
    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      setOpened(true);
    }, 1260);
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        void resumeApocalypseSong();
      } else {
        pauseApocalypseSong();
      }
      return next;
    });
  };

  const handleReplay = () => {
    stopApocalypseSong();
    setSoundEnabled(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setOpened(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF6F1] text-[#231917]">
        {/* Always-visible faded dark tiny-hearts pattern across the whole site */}
        <div className="heart-backdrop" aria-hidden="true" />

        {/* Analog film-grain texture */}
        <div className="film-grain" aria-hidden="true" />

        {/* Ambient scroll-shifting radial light blooms */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <motion.div
            style={{ x: bloomOneX, y: bloomOneY }}
            className="absolute -top-32 left-1/4 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-[#E8C5C0]/38 blur-[125px]"
          />
          <motion.div
            style={{ x: bloomTwoX, y: bloomTwoY }}
            className="absolute top-[42%] right-[8%] h-[34rem] w-[34rem] rounded-full bg-[#C9A96E]/18 blur-[130px]"
          />
          <div className="absolute -bottom-32 left-1/2 h-[32rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#D48C86]/18 blur-[135px]" />
        </div>

        {/* Fixed subtle tiny floating hearts across the entire page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1]"
        >
          <AmbientCanvas active={opened} intensity="hearts" />
        </div>

        {/* Reading-progress gold hairline across very top */}
        {opened && (
          <motion.div
            style={{ scaleX: progressScale }}
            aria-hidden="true"
            className="fixed top-0 right-0 left-0 z-40 h-[2px] origin-left bg-gradient-to-r from-[#C9A96E] via-[#D48C86] to-[#B06761]"
          />
        )}

        {/* Subtle Back button on letter page to return to envelope & silence audio */}
        {opened && (
          <motion.button
            type="button"
            onClick={handleReplay}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Go back to the envelope"
            className="fixed bottom-4 left-4 z-40 inline-flex cursor-pointer items-center gap-2 rounded-[6px] border border-[#C9A96E]/55 bg-[#FAF6F1]/95 px-3.5 py-2 text-[10px] font-medium tracking-[0.18em] text-[#231917] uppercase shadow-[0_8px_24px_-10px_rgba(35,25,23,0.22)] backdrop-blur-md transition-all hover:border-[#D48C86] hover:bg-[#FAF6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] lg:top-6 lg:bottom-auto lg:left-6"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#826F6A]" strokeWidth={1.6} aria-hidden="true" />
            <span>Back</span>
          </motion.button>
        )}

        {/* Audio / song toggle (auto-enabled with Apocalypse on open) */}
        <SoundToggle
          visible={opened}
          enabled={soundEnabled}
          onToggle={handleToggleSound}
        />

        {/* Subtle chapter navigation rail on wide screens */}
        {opened && (
          <nav
            aria-label="Chapters"
            className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
          >
            {CHAPTERS.map((chapter) => {
              const active = activeChapter === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-label={`Jump to ${chapter.label}`}
                  className="group flex items-center gap-2.5"
                >
                  <span
                    className={`text-[9px] tracking-[0.2em] uppercase transition-all duration-300 ${
                      active
                        ? 'translate-x-0 text-[#B06761] opacity-100'
                        : 'translate-x-2 text-[#826F6A] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  >
                    {chapter.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      active
                        ? 'h-2 w-2 bg-[#B06761] ring-4 ring-[#E8C5C0]/45'
                        : 'h-1.5 w-1.5 bg-[#C9A96E]/55 group-hover:bg-[#B06761]'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        )}

        {/* Decorated wax-seal envelope curtain opening */}
        <WaxSealIntro isOpen={opened} onUnseal={handleUnseal} />

        {/* Main editorial narrative */}
        <main className="relative z-10">
          <HeroChapter revealed={opened} />
          <LetterChapter soundEnabled={soundEnabled} />
          <MemoriesChapter />
          <WishesChapter soundEnabled={soundEnabled} />
          <AasthaWishBlock soundEnabled={soundEnabled} />
          <FinaleChapter soundEnabled={soundEnabled} onReplay={handleReplay} />
        </main>
      </div>
    </MotionConfig>
  );
}
