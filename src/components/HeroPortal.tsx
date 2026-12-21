import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { Lang, UI_COPY } from '@/data/i18n';
import { TorinoWordmark } from './TorinoWordmark';
import { WarpCanvas } from './WarpCanvas';

interface HeroPortalProps {
  lang: Lang;
  onProgressChange: (progress: number) => void;
  onExploreMenu: () => void;
}

/**
 * UNZUR-inspired Scroll-Zoom Portal tailored for ToRINO Restaurant & Cafe:
 * - 265vh scroll runway with a sticky 100dvh stage
 * - As the user scrolls, the camera flies straight through the 'o' of ToRINO
 *   while radial spice/roast warp streaks rush past
 * - The warm parchment-cream fill (#F4ECE1) expands seamlessly to cover 100%
 *   of the screen, handing off cleanly to the graph-paper Menu Showcase below
 */
export const HeroPortal: React.FC<HeroPortalProps> = ({
  lang,
  onProgressChange,
  onExploreMenu,
}) => {
  const t = UI_COPY[lang];
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);
  const [progress, setProgress] = useState(0);
  const [ovenGlow, setOvenGlow] = useState(true);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      progressRef.current = clamped;
      setProgress(clamped);
      onProgressChange(clamped);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [onProgressChange]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      setPointer({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Zoom math anchored on 'o' center (19.69% X, 62.86% Y inside 650x140 wordmark)
  const zoomT = Math.max(0, Math.min(1, (progress - 0.04) / 0.84));
  const scale = 1 + Math.pow(zoomT, 3.05) * 64;

  // Gently steer 'o' (which sits ~30.3% left of wordmark center) toward viewport center during zoom
  const centerShiftT = Math.min(1, zoomT * 1.45);
  const shiftXPercent = centerShiftT * 30.3;
  const shiftYPercent = centerShiftT * -12.8;

  // Subtle 3D perspective tilt at idle that flattens cleanly as zoom begins
  const idleFactor = Math.max(0, 1 - zoomT * 3.2);
  const tiltY = (-5 + pointer.x * 5) * idleFactor;
  const tiltX = (2.5 - pointer.y * 4) * idleFactor;

  // Fade hero copy smoothly as portal zoom starts
  const uiFade = Math.max(0, 1 - progress / 0.28);
  // Final seamless parchment-grid crossfade at end of zoom (0.8 -> 0.96)
  const creamVeilOpacity = Math.max(0, Math.min(1, (progress - 0.8) / 0.16));

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[265vh] w-full select-none"
      style={{
        backgroundColor: '#26140C',
      }}
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden">
        {/* Ambient radial espresso / wood-oven glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            background: ovenGlow
              ? 'radial-gradient(circle at 50% 44%, rgba(196, 102, 45, 0.24) 0%, rgba(59, 33, 20, 0.45) 42%, rgba(24, 12, 7, 0.95) 100%)'
              : 'radial-gradient(circle at 50% 44%, rgba(110, 68, 43, 0.2) 0%, rgba(38, 20, 12, 0.85) 60%, rgba(20, 10, 6, 0.98) 100%)',
          }}
        />

        {/* Subtle grain texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(244,236,225,0.9) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Radial Warp Streaks Canvas */}
        <WarpCanvas progressRef={progressRef} ovenGlow={ovenGlow} />

        {/* Top-Right Interactive Mood Switch (like UNZUR's "DECOR / LIGHTS UP") */}
        <div
          className="relative z-10 mx-auto flex w-full max-w-6xl justify-end px-5 pt-28 sm:px-8 sm:pt-32"
          style={{
            opacity: uiFade,
            transform: `translateY(${(1 - uiFade) * -18}px)`,
            pointerEvents: uiFade < 0.15 ? 'none' : 'auto',
          }}
        >
          <button
            type="button"
            onClick={() => setOvenGlow((v) => !v)}
            className="group flex items-center gap-3 rounded-full border border-[#F4ECE1]/15 bg-[#3B2114]/50 px-3.5 py-1.5 backdrop-blur-md transition hover:border-[#F4ECE1]/40"
            title="Toggle Wood-Fired Glow"
          >
            <div className="text-right leading-tight">
              <span className="block text-[11px] font-extrabold tracking-[0.18em] text-[#F4ECE1]">
                {t.kitchenBadge}
              </span>
              <span
                className={`block text-[10px] font-bold tracking-[0.16em] transition-colors ${
                  ovenGlow ? 'text-[#E59A59]' : 'text-[#F4ECE1]/45'
                }`}
              >
                {ovenGlow ? t.ovenOn : t.ovenOff}
              </span>
            </div>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                ovenGlow
                  ? 'border-[#E59A59]/60 bg-[#C97A3E]/25 text-[#F4ECE1]'
                  : 'border-[#F4ECE1]/20 bg-white/5 text-[#F4ECE1]/60'
              }`}
            >
              <Flame className="h-4 w-4" />
            </span>
          </button>
        </div>

        {/* Center Giant ToRINO Portal Wordmark */}
        <div className="relative z-10 my-auto flex w-full items-center justify-center px-4 sm:px-10">
          <div
            className="w-full max-w-[920px] will-change-transform"
            style={{
              transformOrigin: '19.69% 62.86%',
              transform: `translate3d(${shiftXPercent}%, ${shiftYPercent}%, 0) perspective(900px) rotateY(${tiltY}deg) rotateX(${tiltX}deg) scale(${scale})`,
            }}
          >
            <TorinoWordmark
              portalProgress={zoomT}
              eyeOffset={pointer}
              fill="#F4ECE1"
              cutoutFill="#26140C"
            />
            <p
              className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.45em] text-[#E7CFA9]/80 sm:mt-3 sm:text-xs sm:tracking-[0.55em]"
              style={{ opacity: Math.max(0, 1 - zoomT * 4.5) }}
            >
              {t.subtitleWordmark}
            </p>
          </div>
        </div>

        {/* Bottom Editorial Copy + CTA + Arabic Scroll Hint */}
        <div
          className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-6 sm:px-8 sm:pb-9"
          style={{
            opacity: uiFade,
            transform: `translateY(${(1 - uiFade) * 24}px)`,
            pointerEvents: uiFade < 0.15 ? 'none' : 'auto',
          }}
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h1
                className="text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-[#F4ECE1] sm:text-5xl"
                style={{ fontFamily: lang === 'ar' ? 'var(--font-arabic)' : 'var(--font-display)' }}
              >
                {t.heroTitle1}
                <br />
                {t.heroTitle2}
              </h1>
              <p className="mt-2.5 max-w-xs text-sm text-[#E7CFA9]/85 sm:text-base">
                {t.heroTagline}
              </p>
              <button
                type="button"
                onClick={onExploreMenu}
                className="group mt-4 inline-flex min-h-[46px] items-center gap-3 rounded-full border border-[#F4ECE1]/65 bg-[#F4ECE1]/10 px-6 py-2.5 text-sm font-semibold text-[#F4ECE1] backdrop-blur-sm transition hover:bg-[#F4ECE1] hover:text-[#26140C]"
              >
                <span>{t.exploreBtn}</span>
                <ArrowRight className={`h-4 w-4 transition-transform ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
              </button>
            </div>

            {/* Signature Arabic Scroll Prompt (just like UNZUR's "انزل شوف تحت ↓") */}
            <button
              type="button"
              onClick={onExploreMenu}
              className="mx-auto flex flex-col items-center gap-1 text-[#E7CFA9]/90 transition hover:text-[#F4ECE1] sm:mx-0"
              style={{ fontFamily: 'var(--font-arabic)' }}
            >
              <span className="text-xs font-semibold tracking-wide sm:text-sm">
                انزل شوف المنيو
              </span>
              <span className="inline-block animate-bounce text-base leading-none">
                ↓
              </span>
            </button>
          </div>
        </div>

        {/* Seamless Cream Graph-Paper Veil at Final 15% of Portal Zoom */}
        <div
          className="bg-menu-grid pointer-events-none absolute inset-0 z-20"
          style={{ opacity: creamVeilOpacity }}
        />
      </div>
    </section>
  );
};
