import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Heart, X } from 'lucide-react';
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
        className="group paper-surface relative flex h-full w-full cursor-pointer flex-col rounded-[5px] border border-[#D4B483]/35 p-3.5 pb-6 text-left transition-shadow duration-500 hover:border-[#C7B0F2]/55 hover:shadow-[0_32px_72px_-24px_rgba(3,5,14,0.88),0_0_32px_-14px_rgba(166,140,224,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CE9E]"
      >
        {/* Translucent twilight-gold archival tape accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-1.5deg] rounded-[1px] border border-[#D4B483]/28 bg-[#C7B0F2]/20 shadow-[0_2px_6px_rgba(3,5,14,0.35)] backdrop-blur-[3px]"
        />

        {/* Photograph or Velvet Placeholder Frame */}
        <div
          className={`relative w-full overflow-hidden rounded-[3px] bg-[#0F1426] ring-1 ring-[#D4B483]/20 ${
            item.aspectClass ?? 'aspect-[4/5]'
          }`}
        >
          {isPlaceholder ? (
            <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#D4B483]/45 bg-gradient-to-br from-[#171E36] via-[#12182D] to-[#1D1B3B] p-6 text-center">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#D4B483]/45 bg-[#0F1426]/70 text-[#C7B0F2]">
                <Heart className="h-4 w-4 fill-[#A68CE0]/55 text-[#C7B0F2]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <span className="font-serif text-[1.15rem] italic text-[#F2EDE6]">
                Waiting for our next frame
              </span>
              <span className="mt-1.5 max-w-[20ch] text-[10px] tracking-[0.16em] text-[#9893AD] uppercase">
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
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Subtle midnight vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1426]/30 via-transparent to-[#C7B0F2]/6"
              />
            </>
          )}
        </div>

        {/* Velvet Polaroid Caption */}
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium tracking-[0.22em] text-[#C7B0F2] uppercase">
              {item.tag}
            </span>
          </div>
          <h3 className="mt-1.5 font-serif text-[1.48rem] leading-[1.18] font-normal text-[#F2EDE6]">
            {item.title}
          </h3>
          <p className="mt-2 text-[12.5px] leading-[1.68] font-light text-[#C9C3D6]">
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
          <p className="mb-4 text-[11px] font-medium tracking-[0.28em] text-[#C7B0F2] uppercase">
            {letterConfig.memories.chapterLabel}
          </p>
          <h2
            id="memories-heading"
            className="font-serif text-[clamp(2.25rem,5.5vw,3.65rem)] leading-[1.1] font-light text-[#F2EDE6]"
          >
            {letterConfig.memories.heading}
          </h2>
          <div className="gold-hairline mx-auto my-6 h-px w-24" aria-hidden="true" />
          <p className="max-w-[48ch] text-[14px] leading-relaxed font-light text-[#C9C3D6]">
            {letterConfig.memories.subtitle}
          </p>
        </motion.div>

        {/* Staggered Polaroid Strip */}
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

      {/* Starlit Archival Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B18]/80 p-4 backdrop-blur-md sm:p-8"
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
              className="paper-surface relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[6px] border border-[#D4B483]/42 p-4 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close memory view"
                className="absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#D4B483]/45 bg-[#12182D]/92 text-[#F2EDE6] transition-colors hover:border-[#C7B0F2] hover:text-[#E5CE9E]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>

              {selected.imageUrl ? (
                <div className="overflow-hidden rounded-[4px] bg-[#0F1426] ring-1 ring-[#D4B483]/22">
                  <img
                    src={selected.imageUrl}
                    alt={selected.imageAlt}
                    style={{ objectPosition: selected.objectPosition ?? 'center' }}
                    className="max-h-[62svh] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[4px] border border-dashed border-[#D4B483]/45 bg-[#12182D] p-6 text-center">
                  <Heart className="mb-3 h-6 w-6 fill-[#A68CE0]/55 text-[#C7B0F2]" strokeWidth={1.4} />
                  <p className="font-serif text-xl italic text-[#F2EDE6]">Open archival frame</p>
                  <p className="mt-2 max-w-[30ch] text-xs leading-relaxed text-[#9893AD]">
                    Saved for the next favorite moment we capture together in 2027.
                  </p>
                </div>
              )}

              <div className="mt-5 px-1 text-center">
                <p className="text-[10px] font-medium tracking-[0.24em] text-[#C7B0F2] uppercase">
                  {selected.tag}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-[#F2EDE6]">
                  {selected.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed font-light text-[#C9C3D6]">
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
