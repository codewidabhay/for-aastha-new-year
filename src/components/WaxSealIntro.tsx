import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { letterConfig } from '../data/letterConfig';
import { AmbientCanvas } from './AmbientCanvas';

interface WaxSealIntroProps {
  isOpen: boolean;
  onUnseal: () => void;
}

interface TimerState {
  isMidnight: boolean;
  hours: string;
  minutes: string;
  seconds: string;
}

function getCountdown(targetIso: string): TimerState {
  const target = new Date(targetIso).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { isMidnight: true, hours: '00', minutes: '00', seconds: '00' };
  }
  const totalSec = Math.floor(diff / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    isMidnight: false,
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

/** Delicate antique-gold & lavender botanical sprig for screen corners */
function CornerSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`pointer-events-none h-10 w-10 text-[#D4B483] sm:h-12 sm:w-12 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 56 C12 34, 28 18, 54 10"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M22 36 C16 32, 13 26, 17 22 C21 18, 26 24, 22 36 Z"
        fill="#A68CE0"
        fillOpacity="0.32"
        stroke="#D4B483"
        strokeOpacity="0.48"
        strokeWidth="0.7"
      />
      <path
        d="M34 24 C32 16, 36 11, 41 13 C45 15, 42 22, 34 24 Z"
        fill="#C7B0F2"
        fillOpacity="0.28"
        stroke="#D4B483"
        strokeOpacity="0.48"
        strokeWidth="0.7"
      />
      <path
        d="M28 40 C34 40, 39 43, 39 48 C34 48, 29 45, 28 40 Z"
        fill="#D4B483"
        fillOpacity="0.28"
      />
      <circle cx="52" cy="11" r="2" fill="#E5CE9E" fillOpacity="0.82" />
      <circle cx="15" cy="49" r="1.5" fill="#C7B0F2" fillOpacity="0.7" />
    </svg>
  );
}

export function WaxSealIntro({ isOpen, onUnseal }: WaxSealIntroProps) {
  const [stage, setStage] = useState<'sealed' | 'breaking' | 'lifting'>('sealed');
  const [timer, setTimer] = useState<TimerState>(() =>
    getCountdown(letterConfig.yearTransition.targetIsoMidnight)
  );

  useEffect(() => {
    if (!isOpen) {
      setStage('sealed');
    }
  }, [isOpen]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimer(getCountdown(letterConfig.yearTransition.targetIsoMidnight));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    onUnseal();
    setStage('breaking');
    window.setTimeout(() => setStage('lifting'), 460);
  };

  useEffect(() => {
    if (isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        handleOpen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const flapOpen = stage === 'breaking' || stage === 'lifting';

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="wax-seal-curtain"
          initial={{ y: '0%', opacity: 1 }}
          animate={
            stage === 'lifting'
              ? { y: '-104%', opacity: 0.96 }
              : { y: '0%', opacity: 1 }
          }
          exit={{ y: '-106%', opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#0F1426] px-5 py-8"
          role="dialog"
          aria-modal="true"
          aria-label="New Year keepsake envelope for Aastha Joshi"
        >
          {/* Starlit tiny-hearts background pattern */}
          <div className="heart-backdrop" aria-hidden="true" />

          {/* Floating lavender hearts & antique gold starlight */}
          <div className="pointer-events-none absolute inset-0 z-[2]">
            <AmbientCanvas active={!isOpen} intensity="hearts" />
          </div>

          {/* Large blurred ambient twilight blooms */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-[18%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[#6D4E9E]/28 blur-[125px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[12%] bottom-[8%] h-[32rem] w-[32rem] translate-x-1/4 rounded-full bg-[#3A4D8F]/26 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[45%] left-1/2 h-[24rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4B483]/12 blur-[120px]"
          />

          {/* Fine antique-gold double border frame with corner sprigs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 rounded-[4px] border border-[#D4B483]/30 sm:inset-6"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 rounded-[3px] border border-dashed border-[#C7B0F2]/22 sm:inset-8"
          />
          <CornerSprig className="absolute top-3.5 left-3.5 sm:top-6 sm:left-6" />
          <CornerSprig className="absolute top-3.5 right-3.5 -scale-x-100 sm:top-6 sm:right-6" />
          <CornerSprig className="absolute bottom-3.5 left-3.5 -scale-y-100 sm:bottom-6 sm:left-6" />
          <CornerSprig className="absolute right-3.5 bottom-3.5 -scale-x-100 -scale-y-100 sm:right-6 sm:bottom-6" />

          {/* Top Live Midnight Timer + "Open at 12:00" */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: stage === 'lifting' ? 0 : 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mb-5 flex flex-col items-center gap-1.5 sm:mb-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-[6px] border border-[#D4B483]/38 bg-[#171E36]/88 px-4 py-1.5 shadow-[0_12px_28px_-14px_rgba(3,5,14,0.75)] backdrop-blur-md">
              <Heart
                className="h-3 w-3 fill-[#C7B0F2] text-[#C7B0F2]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span className="text-[10px] font-medium tracking-[0.24em] text-[#C7B0F2] uppercase sm:text-[11px]">
                {timer.isMidnight ? "It's 12:00 · Happy New Year" : letterConfig.intro.eyebrow}
              </span>
              {!timer.isMidnight && (
                <>
                  <span className="h-3 w-px bg-[#D4B483]/45" aria-hidden="true" />
                  <span className="font-serif text-[15px] font-medium tracking-[0.1em] tabular-nums text-[#F4E6CC] sm:text-[16px]">
                    {timer.hours}:{timer.minutes}:{timer.seconds}
                  </span>
                </>
              )}
              <Heart
                className="h-3 w-3 fill-[#C7B0F2] text-[#C7B0F2]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Center decorated midnight-velvet envelope */}
          <div className="relative z-10 flex w-full max-w-[470px] flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-2 inline-flex items-center gap-2 font-serif text-xs tracking-[0.26em] text-[#C9C3D6] uppercase"
            >
              <span>{letterConfig.yearTransition.from}</span>
              <Heart className="h-2.5 w-2.5 fill-[#D4B483] text-[#D4B483]" aria-hidden="true" />
              <span>{letterConfig.yearTransition.to}</span>
            </motion.p>

            {/* Single-line balanced serif + Allura script title */}
            <motion.h1
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-3 px-2 text-center"
              aria-label={letterConfig.intro.addressedTo}
            >
              <span className="inline-flex items-baseline whitespace-nowrap px-2 py-1 text-[clamp(1.18rem,3.35vw,2.55rem)] leading-[1.3] font-light text-[#F2EDE6]">
                <span className="font-serif italic">For</span>
                <span className="calligraphy-title mx-[0.22em] text-[1.48em] leading-[1] font-normal">
                  {letterConfig.recipientFullName}
                </span>
                <span className="font-serif italic text-[#C9C3D6]">
                  — Happy New Year.
                </span>
              </span>
            </motion.h1>

            {/* Delicate starlight gold & lavender flourish underline */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <span className="h-px w-14 bg-gradient-to-r from-transparent via-[#D4B483]/75 to-[#C7B0F2]/65 sm:w-24" />
              <Heart className="h-2.5 w-2.5 fill-[#C7B0F2] text-[#E5CE9E]" strokeWidth={1.3} />
              <span className="h-px w-14 bg-gradient-to-l from-transparent via-[#D4B483]/75 to-[#C7B0F2]/65 sm:w-24" />
            </motion.div>

            {/* Cute decorated midnight-velvet envelope container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="envelope-stage relative w-full max-w-[410px] cursor-pointer select-none"
              onClick={handleOpen}
            >
              {/* Soft floating heart accents around envelope */}
              <motion.span
                aria-hidden="true"
                animate={{ y: [-3, 4, -3], rotate: [-12, -4, -12] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-5 -left-4 z-30"
              >
                <Heart className="h-4 w-4 fill-[#A68CE0]/55 text-[#C7B0F2]" strokeWidth={1.3} />
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [3, -4, 3], rotate: [10, 18, 10] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-3 -bottom-4 z-30"
              >
                <Heart className="h-4 w-4 fill-[#D4B483]/45 text-[#E5CE9E]" strokeWidth={1.3} />
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [-2, 3, -2], scale: [1, 1.12, 1] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-1/2 -left-6 z-30 hidden sm:block"
              >
                <Heart className="h-3 w-3 fill-[#E5CE9E]/55 text-[#F4E6CC]" strokeWidth={1.2} />
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [2, -3, 2], scale: [1.08, 0.96, 1.08] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-1/3 -right-6 z-30 hidden sm:block"
              >
                <Heart className="h-3 w-3 fill-[#C7B0F2]/55 text-[#C7B0F2]" strokeWidth={1.2} />
              </motion.span>

              <div className="relative aspect-[1.52/1] w-full rounded-[8px] bg-[#161D35] shadow-[0_38px_86px_-26px_rgba(3,5,14,0.88),0_0_46px_-18px_rgba(109,78,158,0.42)] ring-1 ring-[#D4B483]/45">
                {/* Inner decorative stitched antique-gold border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8px] z-20 rounded-[5px] border border-dashed border-[#D4B483]/42"
                />

                {/* Vintage starlit postage stamp on bottom-right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 bottom-4 z-20 flex h-12 w-10 rotate-[5deg] flex-col items-center justify-center rounded-[2px] border border-[#D4B483]/58 bg-[#1E2644]/95 px-1 text-center shadow-[0_4px_12px_-3px_rgba(3,5,14,0.65)]"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, transparent, transparent 5px, rgba(199,176,242,0.1) 5px, rgba(199,176,242,0.1) 6px)',
                  }}
                >
                  <Heart className="h-3 w-3 fill-[#C7B0F2] text-[#E5CE9E]" strokeWidth={1.2} />
                  <span className="mt-0.5 text-[6.5px] font-semibold tracking-[0.14em] text-[#F2EDE6]">
                    {letterConfig.intro.postageLine1}
                  </span>
                  <span className="text-[6px] tracking-[0.1em] text-[#E5CE9E]">
                    {letterConfig.intro.postageLine2}
                  </span>
                </div>

                {/* Circular postmark on bottom-left */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 z-20 flex h-11 w-11 -rotate-[9deg] flex-col items-center justify-center rounded-full border border-[#D4B483]/42 text-center opacity-85"
                >
                  <span className="text-[6px] font-medium tracking-[0.14em] text-[#C7B0F2] uppercase">
                    With
                  </span>
                  <span className="font-serif text-[8.5px] leading-none italic text-[#E5CE9E]">
                    love
                  </span>
                  <span className="mt-0.5 text-[5.5px] tracking-[0.14em] text-[#C9C3D6]">
                    2027
                  </span>
                </div>

                {/* Inner peeking letter card (hidden cleanly until flap opens) */}
                <motion.div
                  animate={flapOpen ? { y: -34, opacity: 1 } : { y: 0, opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: flapOpen ? 0.14 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-x-[7%] top-[10%] bottom-[8%] flex flex-col items-center justify-center rounded-[4px] border border-[#D4B483]/45 bg-[#1F2847] px-5 text-center shadow-lg"
                >
                  <span className="font-serif text-[10px] tracking-[0.26em] text-[#E5CE9E] uppercase">
                    {letterConfig.yearTransition.dateLabel}
                  </span>
                  <span className="mt-1.5 font-serif text-lg italic text-[#F2EDE6]">
                    Dearest {letterConfig.recipientFirstName},
                  </span>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-px w-7 bg-[#D4B483]/55" />
                    <Heart className="h-2.5 w-2.5 fill-[#C7B0F2] text-[#C7B0F2]" />
                    <span className="h-px w-7 bg-[#D4B483]/55" />
                  </div>
                </motion.div>

                {/* Solid midnight-velvet envelope front folds */}
                <svg
                  viewBox="0 0 410 270"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden rounded-[8px]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1E2747" />
                      <stop offset="100%" stopColor="#151C34" />
                    </linearGradient>
                    <linearGradient id="envBottom" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1B2340" />
                      <stop offset="100%" stopColor="#12182D" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 208,140 0,270" fill="url(#envLeft)" />
                  <polygon points="410,0 202,140 410,270" fill="url(#envLeft)" />
                  <polygon points="0,270 205,128 410,270" fill="url(#envBottom)" />
                  <line x1="0" y1="270" x2="205" y2="128" stroke="#D4B483" strokeOpacity="0.34" strokeWidth="1" />
                  <line x1="410" y1="270" x2="205" y2="128" stroke="#D4B483" strokeOpacity="0.34" strokeWidth="1" />
                  {/* Delicate antique-gold twine band across center */}
                  <line x1="0" y1="138" x2="410" y2="138" stroke="#D4B483" strokeOpacity="0.4" strokeWidth="1.15" />
                </svg>

                {/* Top envelope flap (hinges upward in 3D) */}
                <motion.div
                  animate={flapOpen ? { rotateX: 168 } : { rotateX: 0 }}
                  transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
                  style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
                  className="preserve-3d absolute inset-x-0 top-0 z-20 h-[57%]"
                >
                  <svg
                    viewBox="0 0 410 154"
                    className="h-full w-full drop-shadow-[0_12px_18px_rgba(3,5,14,0.42)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#232D52" />
                        <stop offset="100%" stopColor="#161E38" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 410,0 205,148" fill="url(#envFlap)" />
                    <polyline
                      points="0,0 205,148 410,0"
                      fill="none"
                      stroke="#D4B483"
                      strokeOpacity="0.52"
                      strokeWidth="1.1"
                    />
                    {/* Delicate lavender dotted lining inside flap */}
                    <polyline
                      points="18,4 205,135 392,4"
                      fill="none"
                      stroke="#C7B0F2"
                      strokeOpacity="0.34"
                      strokeDasharray="3 4"
                      strokeWidth="0.9"
                    />
                  </svg>
                </motion.div>

                {/* Twilight lavender silk ribbon bow tails behind the wax seal */}
                <motion.svg
                  viewBox="0 0 180 68"
                  animate={flapOpen ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.38 }}
                  className="pointer-events-none absolute top-[51%] left-1/2 z-20 w-[168px] -translate-x-1/2 -translate-y-1/2"
                  aria-hidden="true"
                >
                  <path
                    d="M90 34 C66 10, 26 8, 22 30 C19 46, 56 44, 90 34 Z"
                    fill="#A68CE0"
                    fillOpacity="0.42"
                    stroke="#D4B483"
                    strokeOpacity="0.62"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M90 34 C114 10, 154 8, 158 30 C161 46, 124 44, 90 34 Z"
                    fill="#A68CE0"
                    fillOpacity="0.42"
                    stroke="#D4B483"
                    strokeOpacity="0.62"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M84 36 C74 50, 62 58, 52 64"
                    stroke="#C7B0F2"
                    strokeOpacity="0.68"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M96 36 C106 50, 118 58, 128 64"
                    stroke="#C7B0F2"
                    strokeOpacity="0.68"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </motion.svg>

                {/* Sculpted antique twilight-lavender & gold wax seal */}
                <motion.div
                  animate={
                    flapOpen
                      ? { scale: 1.18, opacity: 0, rotate: -14, y: -12 }
                      : { scale: 1, opacity: 1, rotate: 0, y: 0 }
                  }
                  whileHover={!flapOpen ? { scale: 1.07 } : undefined}
                  whileTap={!flapOpen ? { scale: 0.96 } : undefined}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-[51%] left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="relative flex h-[78px] w-[78px] items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-full w-full drop-shadow-[0_10px_24px_rgba(3,5,14,0.72)]"
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="waxGrad" cx="34%" cy="30%" r="72%">
                          <stop offset="0%" stopColor="#DECFA8" />
                          <stop offset="28%" stopColor="#C7B0F2" />
                          <stop offset="68%" stopColor="#7C5BB5" />
                          <stop offset="100%" stopColor="#4A3478" />
                        </radialGradient>
                        <radialGradient id="waxRim" cx="50%" cy="50%" r="50%">
                          <stop offset="68%" stopColor="rgba(244,230,204,0)" />
                          <stop offset="92%" stopColor="rgba(244,230,204,0.34)" />
                          <stop offset="100%" stopColor="rgba(15,20,38,0.45)" />
                        </radialGradient>
                      </defs>
                      <path
                        d="M50,6 C62,5 73,10 81,18 C89,26 95,38 94,51 C93,64 87,74 78,83 C69,92 59,94 46,94 C33,94 22,88 15,78 C8,68 4,57 6,44 C8,31 15,20 26,13 C33,8 41,7 50,6 Z"
                        fill="url(#waxGrad)"
                      />
                      <path
                        d="M50,6 C62,5 73,10 81,18 C89,26 95,38 94,51 C93,64 87,74 78,83 C69,92 59,94 46,94 C33,94 22,88 15,78 C8,68 4,57 6,44 C8,31 15,20 26,13 C33,8 41,7 50,6 Z"
                        fill="url(#waxRim)"
                      />
                      <circle cx="50" cy="50" r="32" fill="none" stroke="#F4E6CC" strokeOpacity="0.6" strokeWidth="1.2" />
                      <circle cx="50" cy="50" r="28" fill="none" stroke="#2D1E4F" strokeOpacity="0.45" strokeWidth="0.9" />
                      {/* Tiny stamped heart at top of seal */}
                      <path
                        d="M50 28 C47.8 25.5, 45 26.2, 45 28.5 C45 30.8, 50 33.4, 50 33.4 C50 33.4, 55 30.8, 55 28.5 C55 26.2, 52.2 25.5, 50 28 Z"
                        fill="#F4E6CC"
                        fillOpacity="0.9"
                      />
                    </svg>
                    <span className="pointer-events-none absolute pt-2 font-serif text-[20px] font-medium tracking-[0.06em] text-[#F4E6CC] drop-shadow-[0_1px_2px_rgba(15,20,38,0.85)]">
                      {letterConfig.intro.sealMonogram}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: stage === 'lifting' ? 0 : 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-[36ch] text-center text-[13px] leading-relaxed text-[#C9C3D6]"
            >
              {letterConfig.intro.subline}
            </motion.p>

            {/* Primary Reveal Button — champagne-gold fill with midnight ink */}
            <motion.button
              type="button"
              onClick={handleOpen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: stage === 'lifting' ? 0 : 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative mt-6 inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[6px] border border-[#F4E6CC]/70 bg-[#E5CE9E] px-9 py-3.5 text-[12px] font-semibold tracking-[0.22em] text-[#0F1426] uppercase shadow-[0_18px_42px_-16px_rgba(229,206,158,0.42)] transition-colors hover:bg-[#EFE0BC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7B0F2]"
            >
              <Heart
                className="h-3.5 w-3.5 fill-[#6D4E9E] text-[#6D4E9E] transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <span className="relative z-10">{letterConfig.intro.buttonLabel}</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
