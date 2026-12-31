import { useEffect, useRef } from 'react';

interface EmberParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  rotation: number;
  vRot: number;
  hue: 'gold' | 'rose' | 'ivory' | 'blush';
  kind: 'ember' | 'heart';
}

interface AmbientCanvasProps {
  active: boolean;
  intensity?: 'subtle' | 'warm' | 'hearts';
  className?: string;
}

function drawTinyHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  const s = size * 0.52;
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 1.15, -s * 0.1, -s * 1.25, -s * 1.25, 0, -s * 0.52);
  ctx.bezierCurveTo(s * 1.25, -s * 1.25, s * 1.15, -s * 0.1, 0, s * 0.65);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

export function AmbientCanvas({
  active,
  intensity = 'subtle',
  className = '',
}: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: EmberParticle[] = [];
    const targetCount =
      intensity === 'hearts' ? 42 : intensity === 'warm' ? 50 : 34;

    const palette = {
      gold: '164, 126, 72',
      rose: '154, 84, 78',
      blush: '122, 66, 62',
      ivory: '240, 224, 206',
    };

    const seedParticle = (randomY = true): EmberParticle => {
      const r = Math.random();
      const hue: EmberParticle['hue'] =
        r < 0.42 ? 'blush' : r < 0.78 ? 'rose' : r < 0.94 ? 'gold' : 'ivory';

      const heartRatio =
        intensity === 'hearts' ? 0.8 : intensity === 'warm' ? 0.48 : 0.42;
      const kind: EmberParticle['kind'] =
        Math.random() < heartRatio ? 'heart' : 'ember';

      const baseAlpha =
        kind === 'heart'
          ? 0.22 + Math.random() * 0.22
          : 0.16 + Math.random() * 0.3;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 16,
        radius:
          kind === 'heart'
            ? 4.6 + Math.random() * 5.2
            : 0.8 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.16,
        vy:
          kind === 'heart'
            ? -(0.14 + Math.random() * 0.22)
            : -(0.12 + Math.random() * 0.26),
        alpha: baseAlpha,
        baseAlpha,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.015,
        rotation: (Math.random() - 0.5) * 0.45,
        vRot: (Math.random() - 0.5) * 0.004,
        hue,
        kind,
      };
    };

    const resize = () => {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) {
        const count = width < 640 ? Math.floor(targetCount * 0.68) : targetCount;
        for (let i = 0; i < count; i++) {
          particles.push(seedParticle(true));
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.phase += p.speed;
          p.x += p.vx + Math.sin(p.phase * 0.65) * 0.12;
          p.y += p.vy;
          p.rotation += p.vRot;
          p.alpha = p.baseAlpha * (0.62 + 0.38 * Math.sin(p.phase));

          if (p.y < -22 || p.x < -22 || p.x > width + 22) {
            Object.assign(p, seedParticle(false));
          }
        }

        const rgb = palette[p.hue];

        if (p.kind === 'heart') {
          drawTinyHeart(
            ctx,
            p.x,
            p.y,
            p.radius,
            p.rotation,
            `rgba(${rgb}, ${p.alpha.toFixed(3)})`
          );
        } else {
          const glowRadius = p.radius * 4.2;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
          grad.addColorStop(0, `rgba(${rgb}, ${p.alpha.toFixed(3)})`);
          grad.addColorStop(0.42, `rgba(${rgb}, ${(p.alpha * 0.3).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);

          ctx.beginPath();
          ctx.fillStyle = grad;
          ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 250, 242, ${(p.alpha * 0.8).toFixed(3)})`;
          ctx.arc(p.x, p.y, Math.max(0.45, p.radius * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();
    drawFrame();

    if (!prefersReducedMotion) {
      const loop = () => {
        drawFrame();
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
