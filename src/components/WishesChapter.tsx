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
          <p className="mb-4 text-[11px] font-medium tracking-[0.26em] text-[#826F6A] uppercase">
            {letterConfig.wishes.chapterLabel}
          </p>
          <h2
            id="wishes-heading"
            className="font-serif text-[clamp(2.25rem,5.5vw,3.65rem)] leading-[1.1] font-light text-[#231917]"
          >
            {letterConfig.wishes.heading}
          </h2>
          <div className="gold-hairline mx-auto my-6 h-px w-24" aria-hidden="true" />
          <p className="mx-auto max-w-[46ch] text-[14px] font-light text-[#5A4844]">
            {letterConfig.wishes.subtitle}
          </p>
        </motion.div>

        {/* 2x2 Staggered Paper/Glass Wish Cards */}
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
                  className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[4px] border p-7 text-left backdrop-blur-md transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A96E] sm:p-9 ${
                    isExpanded
                      ? 'border-[#C9A96E]/65 bg-[#FCF9F4]/92 shadow-[0_24px_56px_-28px_rgba(35,25,23,0.18)]'
                      : 'border-[#C9A96E]/28 bg-[#FAF6F1]/68 shadow-[0_12px_32px_-24px_rgba(35,25,23,0.1)] hover:border-[#D48C86]/55 hover:bg-[#FCF9F4]/86'
                  }`}
                >
                  {/* Delicate champagne shimmer sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="card-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#E8C5C0]/24 to-transparent opacity-0 group-hover:opacity-100"
                  />

                  <div className="relative z-10 flex w-full items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 text-[10px] tracking-[0.22em] text-[#826F6A] uppercase">
                        <span className="font-serif text-sm font-medium text-[#B06761] italic">
                          {wish.numeral}.
                        </span>
                        <span>{wish.seasonTag}</span>
                      </div>
                      <h3 className="mt-2.5 font-serif text-[clamp(1.75rem,3vw,2.15rem)] leading-[1.15] font-light text-[#231917]">
                        {wish.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-300 ${
                        isExpanded
                          ? 'rotate-45 border-[#B06761]/60 bg-[#E8C5C0]/28 text-[#B06761]'
                          : 'border-[#C9A96E]/40 text-[#826F6A] group-hover:border-[#D48C86] group-hover:text-[#231917]'
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <p className="relative z-10 mt-3 font-serif text-[1.18rem] italic text-[#5A4844]">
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
                        <div className="mt-5 border-t border-[#C9A96E]/25 pt-5">
                          <p className="max-w-[46ch] text-[14px] leading-[1.8] font-light text-[#231917]/88">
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
