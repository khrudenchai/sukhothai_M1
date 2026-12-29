import { useEffect, useRef } from 'react';

interface ConfettiBurstProps {
  triggerKey: number;
  intensity?: 'normal' | 'celebration';
}

interface RibbonParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  vRot: number;
  color: string;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
}

const COLORS = [
  '#0071E3', // Apple Azure
  '#2E6B62', // Celadon
  '#C9973E', // Sukhothai Gold
  '#E05A47', // Warm Coral
  '#10A37F', // Mint Emerald
  '#F5B942', // Soft Amber
];

export function ConfettiBurst({ triggerKey, intensity = 'normal' }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey === 0) return;
    if (typeof window === 'undefined') return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = intensity === 'celebration' ? 95 : 58;
    const origins =
      intensity === 'celebration'
        ? [
            { x: width * 0.25, y: height * 0.45 },
            { x: width * 0.5, y: height * 0.35 },
            { x: width * 0.75, y: height * 0.45 },
          ]
        : [
            { x: width * 0.32, y: height * 0.52 },
            { x: width * 0.68, y: height * 0.52 },
          ];

    const particles: RibbonParticle[] = [];
    for (let i = 0; i < count; i += 1) {
      const origin = origins[i % origins.length];
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
      const speed = 5 + Math.random() * 8.5;
      particles.push({
        x: origin.x + (Math.random() - 0.5) * 28,
        y: origin.y + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        width: 5 + Math.random() * 5,
        height: 11 + Math.random() * 10,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        opacity: 1,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.08 + Math.random() * 0.08,
      });
    }

    let rafId = 0;
    const startTime = performance.now();
    const duration = intensity === 'celebration' ? 2400 : 1750;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.vy += 0.24; // gentle gravity
        p.vx *= 0.985;
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.9;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.opacity = progress > 0.65 ? Math.max(0, 1 - (progress - 0.65) / 0.35) : 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Draw ribbon-like slightly curved strip (fallback for browsers without roundRect)
        ctx.beginPath();
        const scaleX = Math.cos(p.wobble) * 0.45 + 0.55;
        ctx.scale(scaleX, 1);
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(-p.width / 2, -p.height / 2, p.width, p.height, 2);
        } else {
          ctx.rect(-p.width / 2, -p.height / 2, p.width, p.height);
        }
        ctx.fill();
        ctx.restore();
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [triggerKey, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
