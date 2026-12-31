import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, PenLine, Trash2 } from 'lucide-react';
import { letterConfig } from '../data/letterConfig';
import { playSoftNote, playWishChord } from '../lib/audio';

interface SavedWish {
  id: string;
  text: string;
  mood: string;
  createdAt: string;
}

interface AasthaWishBlockProps {
  soundEnabled: boolean;
}

const WISH_STORAGE_KEY = 'aastha-new-year-written-wishes-v1';

export function AasthaWishBlock({ soundEnabled }: AasthaWishBlockProps) {
  const [draft, setDraft] = useState('');
  const [selectedMood, setSelectedMood] = useState<string>(
    letterConfig.wishJournal.moodTags[0] ?? 'Love'
  );
  const [wishes, setWishes] = useState<SavedWish[]>(() => {
    try {
      const raw = window.localStorage.getItem(WISH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  }, [wishes]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const formattedTime = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const entry: SavedWish = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: cleaned,
      mood: selectedMood,
      createdAt: `${formattedDate} · ${formattedTime}`,
    };

    setWishes((prev) => [entry, ...prev]);
    setDraft('');
    setJustSaved(true);
    playWishChord(soundEnabled);
    window.setTimeout(() => setJustSaved(false), 3200);
  };

  const handleRemove = (id: string) => {
    setWishes((prev) => prev.filter((item) => item.id !== id));
    playSoftNote(soundEnabled, 0);
  };

  return (
    <section
      id="your-wish"
      className="relative px-6 py-14 sm:px-10 sm:py-20"
      aria-labelledby="your-wish-heading"
    >
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 text-center sm:mb-10"
        >
          <p className="mb-4 text-[11px] font-medium tracking-[0.28em] text-[#C7B0F2] uppercase">
            {letterConfig.wishJournal.chapterLabel}
          </p>
          <h2
            id="your-wish-heading"
            className="font-serif text-[clamp(2.15rem,5vw,3.35rem)] leading-[1.12] font-light text-[#F2EDE6]"
          >
            {letterConfig.wishJournal.heading}
          </h2>
          <div className="gold-hairline mx-auto my-6 h-px w-24" aria-hidden="true" />
          <p className="mx-auto max-w-[48ch] text-[14px] leading-relaxed font-light text-[#C9C3D6]">
            {letterConfig.wishJournal.subheading}
          </p>
        </motion.div>

        {/* Velvet Write-Your-Wish Card */}
        <motion.form
          onSubmit={handleSave}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="paper-surface relative rounded-[6px] border border-[#D4B483]/38 p-6 sm:p-10"
        >
          {/* Antique-gold corner ticks */}
          <span aria-hidden="true" className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#D4B483]/58" />
          <span aria-hidden="true" className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#D4B483]/58" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#D4B483]/58" />
          <span aria-hidden="true" className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#D4B483]/58" />

          {/* Header row */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#E5CE9E] uppercase">
              <PenLine className="h-3.5 w-3.5 text-[#C7B0F2]" strokeWidth={1.6} aria-hidden="true" />
              Aastha&apos;s Note
            </span>

            {/* Mood tag selector */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Wish mood tag">
              {letterConfig.wishJournal.moodTags.map((tag) => {
                const active = selectedMood === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setSelectedMood(tag);
                      playSoftNote(soundEnabled, 2);
                    }}
                    className={`cursor-pointer rounded-[4px] border px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase transition-all ${
                      active
                        ? 'border-[#C7B0F2]/80 bg-[#6D4E9E]/38 font-medium text-[#F4E6CC]'
                        : 'border-[#D4B483]/28 bg-[#0F1426]/55 text-[#9893AD] hover:border-[#C7B0F2]/55 hover:text-[#F2EDE6]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <label htmlFor="aastha-wish-input" className="sr-only">
            Write your New Year wish
          </label>
          <textarea
            id="aastha-wish-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={letterConfig.wishJournal.placeholder}
            rows={4}
            maxLength={600}
            className="w-full resize-none rounded-[4px] border border-[#D4B483]/32 bg-[#0F1426]/72 px-4 py-3.5 font-serif text-[1.28rem] leading-[1.68] text-[#F2EDE6] placeholder:italic placeholder:text-[#9893AD]/70 focus:border-[#C7B0F2] focus:outline-none focus:ring-2 focus:ring-[#A68CE0]/28"
          />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] font-light text-[#9893AD]">
              {letterConfig.wishJournal.persistenceNote}
            </span>

            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-[6px] border border-[#F4E6CC]/70 bg-[#E5CE9E] px-7 py-3 text-[11px] font-semibold tracking-[0.22em] text-[#0F1426] uppercase shadow-[0_14px_34px_-16px_rgba(229,206,158,0.42)] transition-all hover:bg-[#EFE0BC] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7B0F2]"
            >
              <Heart className="h-3.5 w-3.5 fill-[#6D4E9E] text-[#6D4E9E]" strokeWidth={1.4} aria-hidden="true" />
              <span>{letterConfig.wishJournal.buttonLabel}</span>
            </button>
          </div>

          <AnimatePresence>
            {justSaved && (
              <motion.p
                key="saved-toast"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                className="mt-4 inline-flex items-center gap-2 text-[12px] font-medium text-[#C7B0F2]"
              >
                <Heart className="h-3 w-3 fill-[#E5CE9E] text-[#E5CE9E]" aria-hidden="true" />
                Your wish has been saved safely right here.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>

        {/* Permanently Saved Wishes Wall */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between px-1">
            <span className="text-[10px] font-medium tracking-[0.26em] text-[#9893AD] uppercase">
              {letterConfig.wishJournal.savedHeading}
              {wishes.length > 0 ? ` (${wishes.length})` : ''}
            </span>
          </div>

          {wishes.length === 0 ? (
            <div className="rounded-[6px] border border-dashed border-[#D4B483]/35 bg-[#171E36]/42 px-6 py-8 text-center backdrop-blur-sm">
              <Heart
                className="mx-auto mb-2.5 h-4 w-4 text-[#C7B0F2]/75"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="font-serif text-[1.15rem] italic text-[#C9C3D6]">
                {letterConfig.wishJournal.emptyNote}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {wishes.map((wish) => (
                  <motion.article
                    key={wish.id}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="paper-surface relative rounded-[6px] border border-[#D4B483]/38 px-6 py-5 sm:px-7 sm:py-6"
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5 text-[10px] tracking-[0.2em] uppercase">
                        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C7B0F2]/35 bg-[#6D4E9E]/30 px-2 py-0.5 font-medium text-[#F4E6CC]">
                          <Heart className="h-2.5 w-2.5 fill-[#E5CE9E] text-[#E5CE9E]" aria-hidden="true" />
                          {wish.mood}
                        </span>
                        <span className="text-[#9893AD]">{wish.createdAt}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemove(wish.id)}
                        aria-label="Remove this wish"
                        className="cursor-pointer rounded-[4px] p-1.5 text-[#9893AD] transition-colors hover:bg-[#6D4E9E]/30 hover:text-[#F4E6CC]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>

                    <p className="whitespace-pre-wrap font-serif text-[1.32rem] leading-[1.68] text-[#F2EDE6]">
                      &ldquo;{wish.text}&rdquo;
                    </p>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
