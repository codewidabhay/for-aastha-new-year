import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { letterConfig } from '../data/letterConfig';
import { playSoftNote } from '../lib/audio';

interface WishesChapterProps {
  soundEnabled: boolean;
}

export function WishesChapter({ soundEnabled }: WishesChapterProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    letterConfig.wishes.items[0]?.id ?? null
  );

  const toggle = (id: string, idx: number) => {
    setExpandedId((prev) => {
      const next = prev === id ? null : id;
      if (next) playSoftNote(soundEnabled, idx + 1);
      return next;
    });
  };

  return (
    <section
      id="wishes"
      className="relative px-6 py-14 sm:px-10 sm:py-20"
      aria-labelledby="wishes-heading"
    >
      <div className="mx-auto max-w-5xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-4 text-[11px] font-medium tracking-[0.28em] text-[#C7B0F2] uppercase">
            {letterConfig.wishes.chapterLabel}
          </p>
          <h2
            id="wishes-heading"
            className="font-serif text-[clamp(2.25rem,5.5vw,3.65rem)] leading-[1.1] font-light text-[#F2EDE6]"
          >
            {letterConfig.wishes.heading}
          </h2>
          <div className="gold-hairline mx-auto my-6 h-px w-24" aria-hidden="true" />
          <p className="mx-auto max-w-[46ch] text-[14px] font-light text-[#C9C3D6]">
            {letterConfig.wishes.subtitle}
          </p>
        </motion.div>

        {/* 2x2 Staggered Midnight Velvet Wish Cards */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {letterConfig.wishes.items.map((wish, idx) => {
            const isExpanded = expandedId === wish.id;
            return (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={idx % 2 === 1 ? 'md:translate-y-6' : ''}
              >
                <button
                  type="button"
                  onClick={() => toggle(wish.id, idx)}
                  aria-expanded={isExpanded}
                  className={`group paper-surface relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[6px] border p-7 text-left transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CE9E] sm:p-9 ${
                    isExpanded
                      ? 'border-[#D4B483]/58 shadow-[0_24px_60px_-24px_rgba(3,5,14,0.82),0_0_28px_-14px_rgba(166,140,224,0.28)]'
                      : 'border-[#D4B483]/30 hover:border-[#C7B0F2]/52'
                  }`}
                >
                  {/* Delicate corner ticks */}
                  <span aria-hidden="true" className="absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-[#D4B483]/45" />
                  <span aria-hidden="true" className="absolute right-2.5 bottom-2.5 h-2.5 w-2.5 border-r border-b border-[#D4B483]/45" />

                  {/* Starlight shimmer sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="card-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#C7B0F2]/16 to-transparent opacity-0 group-hover:opacity-100"
                  />

                  <div className="relative z-10 flex w-full items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] text-[#9893AD] uppercase">
                        <span className="font-serif text-sm font-medium text-[#E5CE9E] italic">
                          {wish.numeral}.
                        </span>
                        <span>{wish.seasonTag}</span>
                      </div>
                      <h3 className="mt-2.5 font-serif text-[clamp(1.75rem,3vw,2.15rem)] leading-[1.15] font-light text-[#F2EDE6]">
                        {wish.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-300 ${
                        isExpanded
                          ? 'rotate-45 border-[#E5CE9E]/65 bg-[#6D4E9E]/35 text-[#F4E6CC]'
                          : 'border-[#D4B483]/38 text-[#C9C3D6] group-hover:border-[#C7B0F2] group-hover:text-[#F2EDE6]'
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <p className="relative z-10 mt-3 font-serif text-[1.18rem] italic text-[#C9C3D6]">
                    {wish.whisper}
                  </p>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="promise-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 overflow-hidden"
                      >
                        <div className="mt-5 border-t border-[#D4B483]/22 pt-5">
                          <p className="max-w-[46ch] text-[14px] leading-[1.82] font-light text-[#F2EDE6]/88">
                            {wish.promise}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
