import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Flame, Plus } from 'lucide-react';
import { Lang, UI_COPY } from '@/data/i18n';
import { MenuItem } from '@/data/menu';

interface SignatureCarouselProps {
  lang: Lang;
  items: MenuItem[];
  onQuickAdd: (item: MenuItem) => void;
  onOpenDetails: (item: MenuItem) => void;
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect width="600" height="600" fill="#EADBC8"/><circle cx="300" cy="290" r="110" fill="#5E3822" opacity="0.14"/><text x="300" y="305" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="34" fill="#3B2114">ToRINO</text></svg>`
  );

/**
 * Editorial Graph-Paper Signature Showcase Card (inspired by UNZUR frames 10s-14s):
 * - Header counter: ● BEST SELLERS · 6 DISHES   01 / 06
 * - Touch-swipeable showcase card with rounded food photography, category & discount pills,
 *   bold condensed display typography, EGP pricing, + ADD TO ORDER, DETAILS ->, and progress bar
 */
export const SignatureCarousel: React.FC<SignatureCarouselProps> = ({
  lang,
  items,
  onQuickAdd,
  onOpenDetails,
}) => {
  const t = UI_COPY[lang];
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const total = items.length;
  const current = items[index] ?? items[0];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 42) {
      if (delta < 0) next();
      else prev();
    }
    setTouchStartX(null);
  };

  if (!current) return null;

  const formattedIdx = String(index + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      id="signatures"
      className="bg-menu-grid relative z-20 px-4 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto max-w-5xl">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="overflow-hidden rounded-[28px] border border-[#5E3822]/14 bg-[#FAF5ED]/95 shadow-[0_24px_70px_rgba(38,20,12,0.08)]"
        >
          {/* Top Editorial Status Bar */}
          <div className="flex items-center justify-between border-b border-[#5E3822]/12 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="h-2 w-2 rounded-full bg-[#B84A27]" />
              <span className="text-[#3B2114]">{t.bestSellers}</span>
              <span className="text-[#5E3822]/35">·</span>
              <span className="text-[#5E3822]/65">{total} {t.dishes}</span>
            </div>
            <div className="text-xs font-bold tracking-[0.18em]">
              <span className="text-[#3B2114]">{formattedIdx}</span>
              <span className="text-[#5E3822]/35"> / {formattedTotal}</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10"
              >
                {/* Dish Image Frame */}
                <div className="lg:col-span-6">
                  <div
                    onClick={() => onOpenDetails(current)}
                    className="group relative mx-auto aspect-[4/4.2] max-w-md cursor-pointer overflow-hidden rounded-3xl bg-[#EADBC8] shadow-inner sm:aspect-[4/3.7] lg:max-w-none"
                  >
                    <img
                      src={current.image}
                      alt={current.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_SVG;
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26140C]/45 via-transparent to-transparent" />
                    {(current.prepTime || current.calories) && (
                      <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2">
                        {current.prepTime && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF5ED]/90 px-3 py-1 text-[11px] font-semibold text-[#3B2114] backdrop-blur-md">
                            <Clock className="h-3 w-3 text-[#B84A27]" />
                            {current.prepTime}
                          </span>
                        )}
                        {current.calories && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF5ED]/90 px-3 py-1 text-[11px] font-semibold text-[#3B2114] backdrop-blur-md">
                            <Flame className="h-3 w-3 text-[#B84A27]" />
                            {current.calories}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Dish Copy & Controls */}
                <div className="lg:col-span-6">
                  {/* Category & Discount/Highlight Pills */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#5E3822]/25 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B2114]">
                      {current.tag}
                    </span>
                    {current.discountBadge && (
                      <span className="rounded-full bg-[#B84A27] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#FAF5ED]">
                        {current.discountBadge}
                      </span>
                    )}
                    {current.badge && (
                      <span className="rounded-full bg-[#3B2114] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#E7CFA9]">
                        {current.badge}
                      </span>
                    )}
                  </div>

                  {/* Bold Display Title */}
                  <h2
                    className="mt-4 text-2xl font-extrabold uppercase leading-[1.02] tracking-tight text-[#3B2114] sm:text-4xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {current.name}
                  </h2>

                  {current.arabicHint && (
                    <p
                      className="mt-1.5 text-xs font-semibold text-[#8A5636] sm:text-sm"
                      style={{ fontFamily: 'var(--font-arabic)' }}
                    >
                      {current.arabicHint}
                    </p>
                  )}

                  <p className="mt-3.5 text-sm leading-relaxed text-[#5E3822]/85 sm:text-base">
                    {current.description}
                  </p>

                  {/* Price + Add to Order CTA Row */}
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-[#3B2114] sm:text-xl">
                        {t.fromPrice} {current.price} {t.currency}
                      </span>
                      {current.oldPrice && (
                        <span className="text-sm font-medium text-[#5E3822]/50 line-through">
                          {current.oldPrice} {t.currency}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(current)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3B2114] px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#F4ECE1] shadow-md transition hover:bg-[#B84A27] active:scale-95"
                    >
                      <Plus className="h-4 w-4" />
                      <span>{t.addToOrder}</span>
                    </button>
                  </div>

                  {/* Details Pill */}
                  <div className="mt-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenDetails(current)}
                      className="group inline-flex min-h-[40px] items-center gap-2.5 rounded-full border border-[#5E3822]/25 px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#3B2114] transition hover:border-[#3B2114] hover:bg-[#3B2114]/5"
                    >
                      <span>{t.detailsCustomize}</span>
                      <ArrowRight className={`h-3.5 w-3.5 transition-transform ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                    </button>
                  </div>

                  {/* Progress Segment Bar + Circular Prev/Next Buttons */}
                  <div className="mt-8 border-t border-[#5E3822]/12 pt-5">
                    <div className="flex gap-1.5">
                      {items.map((it, idx) => (
                        <button
                          key={it.id}
                          type="button"
                          onClick={() => setIndex(idx)}
                          aria-label={`Go to slide ${idx + 1}`}
                          className={`h-1 flex-1 rounded-full transition-all ${
                            idx === index ? 'bg-[#3B2114]' : 'bg-[#5E3822]/15 hover:bg-[#5E3822]/30'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={prev}
                          aria-label="Previous signature dish"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#5E3822]/22 text-[#3B2114] transition hover:border-[#3B2114] hover:bg-[#3B2114] hover:text-[#F4ECE1]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={next}
                          aria-label="Next signature dish"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#5E3822]/22 text-[#3B2114] transition hover:border-[#3B2114] hover:bg-[#3B2114] hover:text-[#F4ECE1]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E3822]/60">
                        {t.swipeHint}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
