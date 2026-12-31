import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { letterConfig } from '../data/letterConfig';
import { AmbientCanvas } from './AmbientCanvas';

interface HeroChapterProps {
  revealed: boolean;
}

interface CountdownState {
  isNewYear: boolean;
  hours: string;
  minutes: string;
  seconds: string;
}

function computeCountdown(targetIso: string): CountdownState {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { isNewYear: true, hours: '00', minutes: '00', seconds: '00' };
  }

  const totalSec = Math.floor(diff / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return {
    isNewYear: false,
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export function HeroChapter({ revealed }: HeroChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(letterConfig.yearTransition.targetIsoMidnight)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(letterConfig.yearTransition.targetIsoMidnight));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[84svh] flex-col items-center justify-between overflow-x-clip px-6 pt-16 pb-8 sm:px-10 sm:pt-20 sm:pb-10"
    >
      {/* Gentle floating starlight, tiny hearts & champagne embers */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <AmbientCanvas active={revealed} intensity="hearts" />
      </div>

      {/* Top Edition Metadata */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-3xl items-center justify-center gap-4 text-[10px] tracking-[0.24em] text-[#826F6A] uppercase sm:text-[11px]"
      >
        <span>{letterConfig.yearTransition.editionLabel}</span>
        <span className="hidden h-3 w-px bg-[#C9A96E]/45 sm:inline-block" aria-hidden="true" />
        <span className="hidden sm:inline">{letterConfig.yearTransition.dateLabel}</span>
      </motion.div>

      {/* Centerpiece Kinetic Typography */}
      <motion.div
        style={{ y: headlineY, opacity: headlineOpacity }}
        className="relative z-10 my-auto flex max-w-4xl flex-col items-center py-6 text-center"
      >
        {/* Live Year Transition Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={revealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-[6px] border border-[#C9A96E]/45 bg-[#FAF6F1]/75 px-5 py-2 text-[11px] tracking-[0.22em] text-[#5A4844] uppercase shadow-[0_6px_24px_-14px_rgba(35,25,23,0.16)] backdrop-blur-sm"
        >
          <span className="font-medium text-[#826F6A]">{letterConfig.yearTransition.from}</span>
          <span className="h-px w-5 bg-[#C9A96E]" aria-hidden="true" />
          <span className="font-semibold text-[#B06761]">{letterConfig.yearTransition.to}</span>
          <span className="text-[#C9A96E]" aria-hidden="true">·</span>
          <span className="tabular-nums text-[#231917]/85">
            {countdown.isNewYear
              ? `Welcome, ${letterConfig.yearTransition.to}`
              : `${countdown.hours}:${countdown.minutes}:${countdown.seconds} to midnight`}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-[11px] font-medium tracking-[0.26em] text-[#826F6A] uppercase"
        >
          {letterConfig.hero.eyebrow}
        </motion.p>

        {/* Main Editorial Serif Display Title */}
        <h1 className="font-serif font-light tracking-[-0.02em] text-[#231917]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={revealed ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
              transition={{ duration: 1.0, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[clamp(2.85rem,9vw,6.4rem)] leading-[0.98]"
            >
              {letterConfig.hero.headlineLine1}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={revealed ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[clamp(3.15rem,10vw,7.1rem)] leading-[1.02] italic text-[#B06761]"
            >
              {letterConfig.hero.headlineLine2}
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="gold-hairline my-8 h-px w-36"
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[52ch] text-[15px] leading-[1.85] font-light text-[#5A4844] sm:text-[16px]"
        >
          {letterConfig.hero.subtitle}
        </motion.p>
      </motion.div>

      {/* Bottom Scroll Cue */}
      <motion.a
        href="#letter"
        initial={{ opacity: 0, y: 10 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
        className="group relative z-10 flex flex-col items-center gap-3 text-[10px] tracking-[0.26em] text-[#826F6A] uppercase transition-colors hover:text-[#231917]"
      >
        <span>{letterConfig.hero.scrollCue}</span>
        <span className="relative h-8 w-px overflow-hidden bg-[#C9A96E]/25" aria-hidden="true">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#B06761] to-transparent"
          />
        </span>
      </motion.a>
    </section>
  );
}
