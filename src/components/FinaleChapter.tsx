import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { letterConfig } from '../data/letterConfig';
import { playWishChord } from '../lib/audio';
import { AmbientCanvas } from './AmbientCanvas';

interface FinaleChapterProps {
  soundEnabled: boolean;
  onReplay: () => void;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  alpha: number;
  decay: number;
  color: string;
  shape: 'diamond' | 'ribbon' | 'circle';
}

const SPARK_COLORS = ['#E5CE9E', '#F4E6CC', '#D4B483', '#C7B0F2', '#A68CE0', '#F2EDE6'];

export function FinaleChapter({ soundEnabled, onReplay }: FinaleChapterProps) {
  const [wishMade, setWishMade] = useState(false);
  const [wishCount, setWishCount] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<SparkParticle[]>([]);
  const rafRef = useRef<number | null>(null);

  const runBurstLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.offsetWidth || window.innerWidth;
    const height = canvas.offsetHeight || 520;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const alive: SparkParticle[] = [];

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.048;
        p.vx *= 0.986;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) continue;
        alive.push(p);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.65, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          ctx.fillRect(-p.size * 1.1, -p.size * 0.25, p.size * 2.2, p.size * 0.5);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      particlesRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(draw);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMakeWish = () => {
    setWishMade(true);
    setWishCount((c) => c + 1);
    playWishChord(soundEnabled);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.offsetWidth || window.innerWidth;
    const height = canvas.offsetHeight || 520;
    const origins = [
      { x: width * 0.5, y: height * 0.44 },
      { x: width * 0.32, y: height * 0.5 },
      { x: width * 0.68, y: height * 0.5 },
    ];

    origins.forEach((origin, oIdx) => {
      const count = oIdx === 0 ? 52 : 28;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const speed = 1.6 + Math.random() * 4.6;
        const r = Math.random();
        const shape: SparkParticle['shape'] =
          r < 0.42 ? 'diamond' : r < 0.78 ? 'circle' : 'ribbon';
        particlesRef.current.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (1.8 + Math.random() * 1.4),
          size: 2.8 + Math.random() * 4.6,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          alpha: 0.92 + Math.random() * 0.08,
          decay: 0.0085 + Math.random() * 0.008,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          shape,
        });
      }
    });

    runBurstLoop();
  };

  return (
    <section
      id="finale"
      className="relative flex flex-col items-center justify-between overflow-x-clip px-6 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12"
      aria-labelledby="finale-heading"
    >
      {/* Warm starlight lavender & gold ember field */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <AmbientCanvas active intensity="warm" />
      </div>

      {/* Sparkle celebration canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      <div className="relative z-10 my-auto flex max-w-2xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-[11px] font-medium tracking-[0.28em] text-[#C7B0F2] uppercase"
        >
          {letterConfig.finale.chapterLabel}
        </motion.p>

        <motion.h2
          id="finale-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[clamp(2.4rem,6vw,4.35rem)] leading-[1.08] font-light text-[#F2EDE6]"
        >
          {letterConfig.finale.heading}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="gold-hairline my-7 h-px w-28"
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[46ch] text-[15px] leading-[1.85] font-light text-[#C9C3D6]"
        >
          {letterConfig.finale.subheading}
        </motion.p>

        {/* Make a Wish Together CTA — champagne gold with midnight ink */}
        <motion.button
          type="button"
          onClick={handleMakeWish}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-10 inline-flex cursor-pointer items-center gap-3 rounded-[6px] border border-[#F4E6CC]/70 bg-[#E5CE9E] px-9 py-4 text-[12px] font-semibold tracking-[0.22em] text-[#0F1426] uppercase shadow-[0_20px_50px_-18px_rgba(229,206,158,0.44)] transition-colors hover:bg-[#EFE0BC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7B0F2]"
        >
          <Sparkles
            className="h-4 w-4 text-[#6D4E9E] transition-transform duration-500 group-hover:rotate-12"
            strokeWidth={1.7}
            aria-hidden="true"
          />
          <span>
            {wishMade ? 'Send Another Spark' : letterConfig.finale.buttonLabel}
          </span>
        </motion.button>

        {/* Revealed Wish Keepsake Note */}
        <AnimatePresence>
          {wishMade && (
            <motion.div
              key={`wish-note-${wishCount > 0 ? 'shown' : 'hidden'}`}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="paper-surface relative mt-8 max-w-md rounded-[6px] border border-[#D4B483]/42 px-6 py-5 text-center"
              role="status"
              aria-live="polite"
            >
              <span aria-hidden="true" className="absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#D4B483]/50" />
              <span aria-hidden="true" className="absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-[#D4B483]/50" />
              <p className="text-[10px] font-medium tracking-[0.26em] text-[#C7B0F2] uppercase">
                {letterConfig.finale.wishGrantedTitle}
                {wishCount > 1 ? ` · ×${wishCount}` : ''}
              </p>
              <p className="mt-2 font-serif text-[1.24rem] leading-relaxed italic text-[#F2EDE6]">
                {letterConfig.finale.wishGrantedMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final Sign-off, listening reminder (shown once), & Replay Opening */}
        <div className="mt-14 flex flex-col items-center gap-4">
          <p className="rounded-[6px] border border-[#D4B483]/35 bg-[#171E36]/75 px-5 py-2 text-[12.5px] tracking-[0.04em] italic text-[#C7B0F2] backdrop-blur-sm">
            Please keep this screen open until the song finishes.
          </p>

          <p className="mt-1 font-serif text-[1.48rem] italic text-[#C9C3D6]">
            {letterConfig.finale.signOffLine}
          </p>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] border border-[#D4B483]/40 bg-[#171E36]/82 px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#F2EDE6] uppercase backdrop-blur-sm transition-all hover:border-[#C7B0F2] hover:bg-[#1E2747] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5CE9E]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#E5CE9E]" strokeWidth={1.6} aria-hidden="true" />
            <span>{letterConfig.finale.replayLabel}</span>
          </button>
        </div>
      </div>

      {/* Footer colophon */}
      <footer className="relative z-10 mt-14 flex w-full max-w-5xl flex-col items-center justify-between gap-2 border-t border-[#D4B483]/22 pt-6 text-[10px] tracking-[0.22em] text-[#9893AD] uppercase sm:flex-row">
        <span>{letterConfig.finale.footerMeta}</span>
        <span>For {letterConfig.recipientFullName}</span>
      </footer>
    </section>
  );
}
