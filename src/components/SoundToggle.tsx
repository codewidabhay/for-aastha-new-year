import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { letterConfig } from '../data/letterConfig';

interface SoundToggleProps {
  visible: boolean;
  enabled: boolean;
  onToggle: () => void;
}

export function SoundToggle({ visible, enabled, onToggle }: SoundToggleProps) {
  if (!visible) return null;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={
        enabled
          ? `Pause ${letterConfig.audio.title} and sound`
          : `Play ${letterConfig.audio.title}`
      }
      aria-pressed={enabled}
      className="fixed right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-2 rounded-[6px] border border-[#D4B483]/40 bg-[#171E36]/88 px-3.5 py-2 text-[10px] font-medium tracking-[0.2em] text-[#F2EDE6] uppercase shadow-[0_10px_28px_-10px_rgba(3,5,14,0.65)] backdrop-blur-md transition-all hover:border-[#C7B0F2]/65 hover:bg-[#1E2747] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5CE9E] lg:top-6 lg:right-6 lg:bottom-auto"
    >
      {enabled ? (
        <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
          <span className="wave-bar h-3 w-[2px] rounded-full bg-[#C7B0F2]" style={{ animationDelay: '0ms' }} />
          <span className="wave-bar h-3 w-[2px] rounded-full bg-[#E5CE9E]" style={{ animationDelay: '180ms' }} />
          <span className="wave-bar h-3 w-[2px] rounded-full bg-[#A68CE0]" style={{ animationDelay: '340ms' }} />
        </span>
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#C9C3D6]" strokeWidth={1.6} aria-hidden="true" />
      )}
      <span className="hidden sm:inline">
        {enabled ? letterConfig.audio.title : 'Sound off'}
      </span>
      {enabled && <Volume2 className="sr-only" aria-hidden="true" />}
    </motion.button>
  );
}
