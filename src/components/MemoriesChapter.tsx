import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Heart, ImagePlus, X } from 'lucide-react';
import { letterConfig, type MemoryCard } from '../data/letterConfig';

function PolaroidCard({
  item,
  index,
  onSelect,
}: {
  item: MemoryCard;
  index: number;
  onSelect: (card: MemoryCard) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6.5, 6.5]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isPlaceholder = !item.imageUrl;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28, rotate: item.tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: item.tilt }}
      whileHover={{ y: -8, rotate: item.tilt * 0.25, zIndex: 10 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="relative flex w-full flex-col sm:w-[290px] lg:w-[228px] lg:shrink-0 xl:w-[268px] 2xl:w-[292px]"
    >
      <motion.button
        type="button"
        onClick={() => onSelect(item)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative flex h-full w-full cursor-pointer flex-col rounded-[3px] border border-[#C9A96E]/32 bg-[#FCF9F4] p-3.5 pb-6 text-left shadow-[0_22px_50px_-28px_rgba(35,25,23,0.22),0_4px_12px_-6px_rgba(35,25,23,0.08)] transition-shadow duration-500 hover:shadow-[0_32px_68px_-28px_rgba(35,25,23,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A96E]"
      >
        {/* Top subtle archival tape accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-1.5deg] rounded-[1px] bg-[#EFE5D7]/80 shadow-[0_1px_2px_rgba(35,25,23,0.08)] backdrop-blur-[2px]"
        />

        {/* Photograph or Editorial Placeholder Frame */}
        <div
          className={`relative w-full overflow-hidden rounded-[2px] bg-[#EFE6DA] ${
            item.aspectClass ?? 'aspect-[4/5]'
          }`}
        >
          {isPlaceholder ? (
            <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#C9A96E]/55 bg-gradient-to-br from-[#F7F1E8] via-[#F1E7DB] to-[#EBDED5] p-6 text-center">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#C9A96E]/45 bg-[#FAF6F1]/80 text-[#B06761]">
                <Heart className="h-4 w-4 fill-[#E8C5C0] text-[#B06761]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <span className="font-serif text-[1.15rem] italic text-[#5A4844]">
                Waiting for our next frame
              </span>
              <span className="mt-1.5 max-w-[20ch] text-[10px] tracking-[0.14em] text-[#826F6A] uppercase">
                To be filled in 2027
              </span>
            </div>
          ) : (
            <>
              <img
                src={item.imageUrl}
                alt={item.imageAlt}
                loading="lazy"
                style={{ objectPosition: item.objectPosition ?? 'center center' }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              {/* Soft warm photographic vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231917]/16 via-transparent to-[#FAF6F1]/8"
              />
            </>
          )}
        </div>

        {/* Polaroid Editorial Caption */}
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium tracking-[0.2em] text-[#B06761] uppercase">
              {item.tag}
            </span>
          </div>
          <h3 className="mt-1.5 font-serif text-[1.45rem] leading-[1.18] font-normal text-[#231917]">
            {item.title}
          </h3>
          <p className="mt-2 text-[12.5px] leading-[1.65] font-light text-[#5A4844]">
            {item.caption}
          </p>
        </div>
      </motion.button>
    </motion.div>
  );
}

export function MemoriesChapter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<MemoryCard | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle horizontal drift on desktop for editorial cinema feel
  const driftX = useTransform(scrollYProgress, [0.1, 0.9], [28, -28]);

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative overflow-x-clip px-6 py-14 sm:px-10 sm:py-20"
      aria-labelledby="memories-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-center text-center sm:mb-14"
        >
          <p className="mb-4 text-[11px] font-medium tracking-[0.26em] text-[#826F6A] uppercase">
            {letterConfig.memories.chapterLabel}
          </p>
          <h2
            id="memories-heading"
            className="font-serif text-[clamp(2.25rem,5.5vw,3.65rem)] leading-[1.1] font-light text-[#231917]"
          >
            {letterConfig.memories.heading}
          </h2>
          <div className="gold-hairline mx-auto my-6 h-px w-24" aria-hidden="true" />
          <p className="max-w-[48ch] text-[14px] leading-relaxed font-light text-[#5A4844]">
            {letterConfig.memories.subtitle}
          </p>
        </motion.div>

        {/* Staggered Polaroid Strip — scrolls naturally on mobile, subtle drift on desktop */}
        <motion.div
          style={isDesktop ? { x: driftX } : undefined}
          className="mx-auto grid grid-cols-1 items-center gap-10 sm:grid-cols-2 lg:flex lg:flex-nowrap lg:items-start lg:justify-center lg:gap-7"
        >
          {letterConfig.memories.items.map((item, idx) => (
            <div
              key={item.id}
              className={`flex justify-center ${
                idx % 2 === 1 ? 'lg:mt-10' : ''
              }`}
            >
              <PolaroidCard item={item} index={idx} onSelect={setSelected} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Minimal Archival Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231917]/65 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[4px] border border-[#C9A96E]/45 bg-[#FCF9F4] p-4 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.5)] sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close memory view"
                className="absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#C9A96E]/45 bg-[#FCF9F4]/92 text-[#231917] transition-colors hover:border-[#B06761] hover:text-[#B06761]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>

              {selected.imageUrl ? (
                <div className="overflow-hidden rounded-[2px] bg-[#EFE6DA]">
                  <img
                    src={selected.imageUrl}
                    alt={selected.imageAlt}
                    style={{ objectPosition: selected.objectPosition ?? 'center' }}
                    className="max-h-[62svh] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[2px] border border-dashed border-[#C9A96E]/55 bg-[#F4EEE6] p-6 text-center">
                  <ImagePlus className="mb-3 h-6 w-6 text-[#B06761]" strokeWidth={1.4} />
                  <p className="font-serif text-xl italic text-[#5A4844]">Open archival frame</p>
                  <p className="mt-2 max-w-[30ch] text-xs leading-relaxed text-[#826F6A]">
                    Saved for the next favorite moment we capture together in 2027.
                  </p>
                </div>
              )}

              <div className="mt-5 px-1 text-center">
                <p className="text-[10px] font-medium tracking-[0.22em] text-[#B06761] uppercase">
                  {selected.tag}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-[#231917]">
                  {selected.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed font-light text-[#5A4844]">
                  {selected.note ?? selected.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
