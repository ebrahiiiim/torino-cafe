import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Plus } from 'lucide-react';
import { MENU_CATEGORIES, MenuCategory, MenuItem, TORINO_INFO } from '@/data/menu';

interface FullMenuSectionProps {
  items: MenuItem[];
  onQuickAdd: (item: MenuItem) => void;
  onOpenDetails: (item: MenuItem) => void;
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><rect width="600" height="450" fill="#EADBC8"/><text x="300" y="235" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="30" fill="#3B2114">ToRINO</text></svg>`
  );

export const FullMenuSection: React.FC<FullMenuSectionProps> = ({
  items,
  onQuickAdd,
  onOpenDetails,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section id="full-menu" className="bg-menu-grid relative z-20 px-4 pb-20 sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#5E3822]/15 pt-12 sm:flex-row sm:items-end sm:pt-16">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#B84A27]">
              ● FULL KITCHEN &amp; ROASTERY
            </span>
            <h2
              className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-[#3B2114] sm:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              THE TORINO MENU.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-sm text-sm text-[#5E3822]/80 sm:text-right">
              Crafted fresh to order — wood-fired Neapolitan dough, bronze-die pasta, prime smash burgers &amp; specialty Arabica pours.
            </p>
            <a
              href={TORINO_INFO.menuPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#5E3822]/25 bg-[#FAF5ED] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#3B2114] transition hover:border-[#3B2114] hover:bg-[#3B2114] hover:text-[#F4ECE1]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>View Original Flipbook Menu</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
          {MENU_CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative min-h-[42px] shrink-0 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                  active
                    ? 'bg-[#3B2114] text-[#F4ECE1] shadow-md'
                    : 'border border-[#5E3822]/20 bg-[#FAF5ED]/80 text-[#3B2114] hover:border-[#3B2114]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Dish Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#5E3822]/14 bg-[#FAF5ED] p-4 shadow-[0_12px_35px_rgba(38,20,12,0.05)] transition hover:-translate-y-1 hover:border-[#5E3822]/35"
            >
              <div>
                <div
                  onClick={() => onOpenDetails(item)}
                  className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#EADBC8]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_SVG;
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="rounded-full bg-[#FAF5ED]/92 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#3B2114] backdrop-blur-md">
                      {item.tag}
                    </span>
                    {(item.discountBadge || item.badge) && (
                      <span className="rounded-full bg-[#B84A27] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#FAF5ED]">
                        {item.discountBadge ?? item.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 px-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      onClick={() => onOpenDetails(item)}
                      className="cursor-pointer text-lg font-extrabold uppercase leading-snug text-[#3B2114] transition group-hover:text-[#B84A27]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onOpenDetails(item)}
                      aria-label={`Details for ${item.name}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#5E3822]/20 text-[#3B2114] transition hover:bg-[#3B2114] hover:text-[#F4ECE1]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {item.arabicHint && (
                    <p
                      className="mt-0.5 text-xs font-semibold text-[#8A5636]"
                      style={{ fontFamily: 'var(--font-arabic)' }}
                    >
                      {item.arabicHint}
                    </p>
                  )}

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5E3822]/80 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#5E3822]/10 px-1 pt-3.5">
                <div>
                  <span className="text-base font-extrabold text-[#3B2114]">
                    {item.price} EGP
                  </span>
                  {item.oldPrice && (
                    <span className="ml-1.5 text-xs text-[#5E3822]/45 line-through">
                      {item.oldPrice}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onQuickAdd(item)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#3B2114] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F4ECE1] transition hover:bg-[#B84A27] active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
