import React, { useEffect, useRef } from 'react';

interface WarpCanvasProps {
  /** Scroll zoom progress 0..1 */
  progressRef: React.MutableRefObject<number>;
  /** Warm oven ember glow mode */
  ovenGlow: boolean;
}

interface Star {
  angle: number;
  dist: number;
  speed: number;
  size: number;
  warm: boolean;
}

/**
 * 60fps HTML5 Canvas radial particle warp field:
 * - At idle (progress = 0): gentle floating roast/spice sparks drifting outward
 * - While scrolling (progress 0 -> 0.85): accelerates into radial warp streaks
 *   flying past the viewer as they zoom straight into ToRINO's 'o' portal
 */
export const WarpCanvas: React.FC<WarpCanvasProps> = ({ progressRef, ovenGlow }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef(ovenGlow);
  glowRef.current = ovenGlow;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const COUNT = 115;
    const stars: Star[] = Array.from({ length: COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: Math.random(),
      speed: 0.0007 + Math.random() * 0.0016,
      size: 1 + Math.random() * 1.8,
      warm: Math.random() > 0.55,
    }));

    let rafId = 0;

    const render = () => {
      const p = progressRef.current;
      ctx.clearRect(0, 0, width, height);

      if (p < 0.94) {
        const maxR = Math.hypot(width, height) * 0.65;
        // Anchor warp origin slightly left-of-center near 'o' at idle, centering during zoom
        const cx = width * (0.38 + p * 0.12);
        const cy = height * (0.47 + p * 0.03);
        const speedBoost = 1 + p * 22;
        const streakFactor = 3 + p * 36;
        const fadeAlpha = Math.max(0, 1 - Math.max(0, (p - 0.72) / 0.22));

        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.dist += s.speed * speedBoost;
          if (s.dist > 1) {
            s.dist = 0.02 + Math.random() * 0.08;
            s.angle = Math.random() * Math.PI * 2;
          }

          const r1 = s.dist * maxR;
          const r0 = Math.max(0, r1 - streakFactor * s.size * (0.3 + s.dist));

          const cos = Math.cos(s.angle);
          const sin = Math.sin(s.angle);

          const x0 = cx + cos * r0;
          const y0 = cy + sin * r0;
          const x1 = cx + cos * r1;
          const y1 = cy + sin * r1;

          const alpha = Math.min(0.85, s.dist * 1.35) * fadeAlpha;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.strokeStyle =
            s.warm && glowRef.current
              ? `rgba(235, 152, 84, ${alpha})`
              : `rgba(244, 236, 225, ${alpha * 0.85})`;
          ctx.lineWidth = s.size * (1 + p * 0.7);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [progressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[1]"
      aria-hidden="true"
    />
  );
};
