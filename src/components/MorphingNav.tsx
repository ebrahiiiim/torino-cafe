import React from 'react';
import { Globe, Search, ShoppingBag } from 'lucide-react';
import { Lang, MARQUEE_BY_LANG, UI_COPY } from '@/data/i18n';
import { TorinoEmblem, TorinoWordmark } from './TorinoWordmark';

interface MorphingNavProps {
  lang: Lang;
  onToggleLang: () => void;
  portalProgress: number;
  cartCount: number;
  onOpenMenuDrawer: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onScrollTop: () => void;
}

export const MorphingNav: React.FC<MorphingNavProps> = ({
  lang,
  onToggleLang,
  portalProgress,
  cartCount,
  onOpenMenuDrawer,
  onOpenSearch,
  onOpenCart,
  onScrollTop,
}) => {
  const docked = portalProgress >= 0.62;
  const t = UI_COPY[lang];
  const marquee = MARQUEE_BY_LANG[lang];

  return (
    <>
      {/* 1. Top Floating Double-Deck Glass Capsule (Hero State) */}
      <header
        dir="ltr"
        className={`fixed inset-x-0 top-0 z-40 mx-auto max-w-5xl px-3.5 pt-3.5 transition-all duration-500 sm:px-6 sm:pt-5 ${
          docked
            ? 'pointer-events-none -translate-y-28 opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-[#F4ECE1]/18 bg-[#3B2114]/65 shadow-[0_14px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          {/* Upper Marquee Strip */}
          <div className="overflow-hidden border-b border-[#F4ECE1]/12 py-1.5">
            <div className="animate-torino-marquee">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center">
                  {marquee.map((txt, idx) => (
                    <span
                      key={`${dup}-${idx}`}
                      className="flex items-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7CFA9]/90"
                    >
                      <span className="px-5">{txt}</span>
                      <span className="text-[#F4ECE1]/30">|</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Lower Navigation Bar */}
          <div className="flex items-center justify-between px-3.5 py-2.5 sm:px-6 sm:py-3">
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button
                type="button"
                onClick={onOpenMenuDrawer}
                className="min-h-[36px] rounded-full px-2 text-xs font-semibold text-[#F4ECE1] transition hover:text-[#E7CFA9] sm:text-sm"
              >
                {t.menuBtn}
              </button>

              {/* Subtle EN/AR pill toggle */}
              <button
                type="button"
                onClick={onToggleLang}
                aria-label="Switch language"
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[#F4ECE1]/20 bg-[#26140C]/40 px-2.5 text-[11px] font-bold text-[#E7CFA9] transition hover:border-[#F4ECE1]/50 hover:text-[#F4ECE1]"
              >
                <Globe className="h-3 w-3 opacity-80" />
                <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onScrollTop}
              className="w-20 transition-transform hover:scale-105 sm:w-28"
              aria-label="ToRINO Home"
            >
              <TorinoWordmark fill="#F4ECE1" cutoutFill="#3B2114" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-3">
              <button
                type="button"
                onClick={onOpenSearch}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#F4ECE1] transition hover:bg-white/10"
                aria-label="Search menu"
              >
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                className="min-h-[36px] rounded-full bg-[#F4ECE1]/12 px-3 py-1.5 text-xs font-semibold text-[#F4ECE1] transition hover:bg-[#F4ECE1] hover:text-[#26140C] sm:px-3.5 sm:text-sm"
              >
                {t.orderLabel}: {cartCount}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Dynamic-Island Top Notch (Menu State) */}
      <div
        className={`fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-500 ${
          docked
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-12 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={onScrollTop}
          title="Back to ToRINO Portal"
          className="group flex h-9 w-32 items-center justify-center rounded-b-2xl bg-[#180C07] shadow-[0_6px_22px_rgba(24,12,7,0.28)] transition hover:w-36"
        >
          <TorinoEmblem className="h-5 w-5 transition-transform group-hover:scale-110" />
        </button>
      </div>

      {/* 3. Floating Frosted-Glass Bottom Pill Dock (Menu State) */}
      <div
        dir="ltr"
        className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 transition-all duration-500 ${
          docked
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-20 opacity-0'
        }`}
      >
        <nav
          aria-label="Quick navigation dock"
          className="flex items-center gap-2 rounded-full border border-[#5E3822]/18 bg-[#FAF5ED]/92 px-3.5 py-2 shadow-[0_14px_38px_rgba(38,20,12,0.18)] backdrop-blur-xl sm:gap-4 sm:px-5 sm:py-2.5"
        >
          <button
            type="button"
            onClick={onScrollTop}
            className="w-14 shrink-0 sm:w-20"
            aria-label="Scroll to top"
          >
            <TorinoWordmark fill="#3B2114" cutoutFill="#FAF5ED" />
          </button>

          <span className="h-4 w-px bg-[#5E3822]/20" />

          <button
            type="button"
            onClick={onOpenMenuDrawer}
            className="min-h-[36px] px-1 text-xs font-semibold text-[#3B2114] transition hover:text-[#B84A27] sm:text-sm"
          >
            {t.menuBtn}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-[#5E3822]/20 bg-[#EADBC8]/60 px-2.5 text-[11px] font-bold text-[#3B2114] transition hover:border-[#3B2114]"
          >
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#3B2114] transition hover:bg-[#5E3822]/10 sm:h-9 sm:w-9"
            aria-label="Search dishes"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#3B2114] px-3 py-1.5 text-xs font-bold text-[#F4ECE1] transition hover:bg-[#5E3822] sm:px-4 sm:text-sm"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{cartCount}</span>
          </button>
        </nav>
      </div>
    </>
  );
};
