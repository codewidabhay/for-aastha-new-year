/**
 * Audio controller supporting `/audio/apocalypse.m4a`:
 * - Always starts at `letterConfig.audio.startOffsetSeconds` (22s) to skip intro tone
 * - Loops back to 22s on `ended`
 * - Strictly silent on the opening envelope screen until "Open for Aastha" is clicked
 * - Gentle fade-in/out with soft Web Audio chime fallback if file fails to load
 */

import { letterConfig } from '../data/letterConfig';

let audioCtx: AudioContext | null = null;
let songEl: HTMLAudioElement | null = null;
let fadeTimer: number | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getSongElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!songEl) {
    songEl = new Audio(letterConfig.audio.src);
    songEl.preload = 'auto';
    songEl.volume = 0;
    // Loop manually so we always skip the opening tone on repeat too
    songEl.addEventListener('ended', () => {
      if (!songEl) return;
      seekToOffset(songEl);
      void songEl.play().catch(() => {});
    });
  }
  return songEl;
}

function seekToOffset(el: HTMLAudioElement) {
  const offset = letterConfig.audio.startOffsetSeconds;
  const apply = () => {
    try {
      el.currentTime = offset;
    } catch {
      // ignore seek errors before metadata is ready
    }
  };
  if (el.readyState >= 1) {
    apply();
  } else {
    el.addEventListener('loadedmetadata', apply, { once: true });
  }
}

function clearFade() {
  if (fadeTimer !== null) {
    window.clearInterval(fadeTimer);
    fadeTimer = null;
  }
}

function fadeVolume(target: number, durationMs = 1600, onDone?: () => void) {
  const el = songEl;
  if (!el) return;
  clearFade();
  const startVol = el.volume;
  const steps = 24;
  const stepMs = durationMs / steps;
  let current = 0;

  fadeTimer = window.setInterval(() => {
    current += 1;
    const progress = current / steps;
    const nextVol = startVol + (target - startVol) * progress;
    el.volume = Math.max(0, Math.min(1, nextVol));
    if (current >= steps) {
      clearFade();
      onDone?.();
    }
  }, stepMs);
}

/**
 * Starts Apocalypse from 12s immediately inside the "Open for Aastha" user gesture.
 */
export async function startApocalypseSong(): Promise<boolean> {
  const el = getSongElement();
  if (!el) return false;
  try {
    clearFade();
    el.volume = 0;
    seekToOffset(el);
    await el.play();
    // Double-check offset once playback starts in case browser ignored pre-play seek
    if (el.currentTime < letterConfig.audio.startOffsetSeconds - 1) {
      seekToOffset(el);
    }
    fadeVolume(letterConfig.audio.volume, 1800);
    return true;
  } catch {
    playUnsealChime(true);
    return false;
  }
}

/** Softly pauses Apocalypse when the user toggles sound off. */
export function pauseApocalypseSong() {
  const el = songEl;
  if (!el) return;
  fadeVolume(0, 350, () => {
    el.pause();
  });
}

/** Stops and resets Apocalypse back to 12s when returning to the envelope screen. */
export function stopApocalypseSong() {
  clearFade();
  const el = songEl;
  if (!el) return;
  el.pause();
  el.volume = 0;
  seekToOffset(el);
}

/** Resumes Apocalypse gently when toggled back on from the letter page. */
export async function resumeApocalypseSong(): Promise<boolean> {
  const el = getSongElement();
  if (!el) return false;
  try {
    if (el.currentTime < letterConfig.audio.startOffsetSeconds) {
      seekToOffset(el);
    }
    await el.play();
    fadeVolume(letterConfig.audio.volume, 900);
    return true;
  } catch {
    playUnsealChime(true);
    return false;
  }
}

function playBellTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  harmonic.type = 'triangle';
  harmonic.frequency.setValueAtTime(freq * 2, now);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.08, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1900, now);
  filter.frequency.exponentialRampToValueAtTime(520, now + duration);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.045);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + duration + 0.05);
  harmonic.stop(now + duration + 0.05);
}

/** Soft warm chord fallback when audio file cannot play. */
export function playUnsealChime(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playBellTone(ctx, 349.23, 0, 2.8, 0.04);
  playBellTone(ctx, 440.0, 0.14, 2.6, 0.032);
  playBellTone(ctx, 523.25, 0.28, 2.5, 0.028);
  playBellTone(ctx, 659.25, 0.42, 3.0, 0.022);
}

/** Delicate single note when highlighting a favorite line or opening a wish card. */
export function playSoftNote(enabled: boolean, index = 0) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
  playBellTone(ctx, notes[index % notes.length], 0, 1.5, 0.022);
}

/** Radiant ascending arpeggio for the midnight wish burst. */
export function playWishChord(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const chord = [392.0, 493.88, 587.33, 739.99, 880.0, 1174.66];
  chord.forEach((freq, i) => {
    playBellTone(ctx, freq, i * 0.09, 3.2 - i * 0.2, 0.028 - i * 0.002);
  });
}
