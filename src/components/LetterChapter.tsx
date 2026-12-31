import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { letterConfig } from '../data/letterConfig';
import { playSoftNote } from '../lib/audio';

interface LetterChapterProps {
  soundEnabled: boolean;
}

const STORAGE_KEY = 'aastha-new-year-favorite-lines-v1';

export function LetterChapter({ soundEnabled }: LetterChapterProps) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // ignore storage errors
    }
  }, [favoriteIds]);

  const toggleFavorite = (idx: number) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(idx);
      const next = exists ? prev.filter((item) => item !== idx) : [...prev, idx];
      if (!exists) {
        playSoftNote(soundEnabled, idx);
      }
      return next;
    });
  };

  return (
    <section
      id="letter"
      className="relative px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20"
      aria-labelledby="letter-heading"
    >
      <div className="mx-auto max-w-4xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-4 text-[11px] font-medium tracking-[0.28em] text-[#C7B0F2] uppercase">
            {letterConfig.letter.chapterLabel}
          </p>
          <h2
            id="letter-heading"
            className="font-serif text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.1] font-light text-[#F2EDE6]"
          >
            {letterConfig.letter.heading}
          </h2>
          <div className="gold-hairline mx-auto my-6 h-px w-24" aria-hidden="true" />
          <p className="mx-auto flex max-w-[44ch] items-center justify-center gap-2 text-[13px] text-[#9893AD]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D4B483]" strokeWidth={1.6} aria-hidden="true" />
            <span>{letterConfig.letter.subHeading}</span>
          </p>
        </motion.div>

        {/* Velvet Midnight Letter Card */}
        <div className="paper-surface relative mx-auto max-w-[72ch] rounded-[6px] border border-[#D4B483]/35 px-6 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20">
          {/* Antique-gold corner hairline ticks */}
          <span aria-hidden="true" className="absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-[#D4B483]/58" />
          <span aria-hidden="true" className="absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-[#D4B483]/58" />
          <span aria-hidden="true" className="absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-[#D4B483]/58" />
          <span aria-hidden="true" className="absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b border-r border-[#D4B483]/58" />

          {/* Letter metadata bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4B483]/22 pb-5 text-[10px] tracking-[0.24em] text-[#9893AD] uppercase">
            <span>{letterConfig.yearTransition.dateLabel}</span>
            {favoriteIds.length > 0 ? (
              <span className="inline-flex items-center gap-1.5 text-[#F5B8C4]">
                <Heart className="h-3 w-3 fill-[#F0A8B6] text-[#F0A8B6]" strokeWidth={1.8} aria-hidden="true" />
                {favoriteIds.length} {favoriteIds.length === 1 ? 'line kept close' : 'lines kept close'}
              </span>
            ) : (
              <span>Midnight Edition</span>
            )}
          </div>

          {/* Salutation */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 font-serif text-[clamp(1.65rem,3.6vw,2.2rem)] font-normal italic text-[#E5CE9E]"
          >
            {letterConfig.letter.salutation}
          </motion.p>

          {/* Paragraph-by-paragraph interactive note */}
          <div className="mx-auto max-w-[65ch] space-y-6">
            {letterConfig.letter.paragraphs.map((paragraph, index) => {
              const isFavorite = favoriteIds.includes(index);
              return (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => toggleFavorite(index)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{
                    duration: 0.8,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-pressed={isFavorite}
                  className={`group relative block w-full cursor-pointer rounded-[6px] px-3.5 py-3 -mx-3.5 text-left transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A8B4] sm:px-5 sm:-mx-5 ${
                    isFavorite
                      ? 'bg-gradient-to-r from-[#B85272]/34 via-[#8E3F64]/24 to-[#D48A9E]/10 shadow-[inset_3px_0_0_0_#F0A8B6,0_10px_30px_-14px_rgba(232,126,154,0.42)] ring-1 ring-[#F0A8B6]/30'
                      : 'hover:bg-[#B85272]/13 hover:shadow-[inset_2px_0_0_0_rgba(240,168,182,0.42)]'
                  }`}
                >
                  <span
                    className={`block font-serif text-[clamp(1.22rem,2.4vw,1.42rem)] leading-[1.8] font-normal transition-colors duration-500 ${
                      isFavorite
                        ? 'text-[#FFF2F4]'
                        : 'text-[#F2EDE6]/92 group-hover:text-[#FBF4F6]'
                    } ${index === 0 ? 'editorial-dropcap' : ''}`}
                  >
                    {paragraph}
                  </span>

                  {/* Subtle corner favorite indicator */}
                  <span
                    aria-hidden="true"
                    className={`mt-2 inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase transition-all duration-300 ${
                      isFavorite
                        ? 'text-[#F5B8C4] opacity-100'
                        : 'text-[#D4A3B0] opacity-0 group-hover:opacity-80'
                    }`}
                  >
                    <Heart
                      className={`h-2.5 w-2.5 transition-transform duration-300 ${
                        isFavorite
                          ? 'scale-110 fill-[#F0A8B6] text-[#F0A8B6]'
                          : 'text-[#D4A3B0]'
                      }`}
                      strokeWidth={1.8}
                    />
                    {isFavorite ? 'Kept close in rose gold' : 'Keep this line'}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Closing & Signature */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 border-t border-[#D4B483]/22 pt-9"
          >
            <p className="font-serif text-[1.25rem] italic text-[#C9C3D6]">
              {letterConfig.letter.closing}
            </p>
            <p className="calligraphy-title mt-1 text-[clamp(2.4rem,5.5vw,3.35rem)] leading-[1.2] font-normal">
              {letterConfig.letter.signature}
            </p>

            <p className="mt-8 rounded-[3px] border-l border-[#C7B0F2]/55 pl-4 font-sans text-[13px] leading-relaxed italic text-[#9893AD]">
              {letterConfig.letter.postscript}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
