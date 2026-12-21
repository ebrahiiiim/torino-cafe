import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Lang, UI_COPY } from '@/data/i18n';
import { MENU_ITEMS, MenuItem } from '@/data/menu';
import { HeroPortal } from '@/components/HeroPortal';
import { MorphingNav } from '@/components/MorphingNav';
import { SignatureCarousel } from '@/components/SignatureCarousel';
import { FullMenuSection } from '@/components/FullMenuSection';
import { CravingExperience } from '@/components/CravingExperience';
import {
  CartLine,
  DishDetailsModal,
  NavDrawer,
  OrderDrawer,
  SearchModal,
} from '@/components/DrawersAndModals';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('torino_lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });
  const [portalProgress, setPortalProgress] = useState(0);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('torino_lang', lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((l) => (l === 'en' ? 'ar' : 'en'));
  }, []);

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((i) => i.featured),
    []
  );

  const cartCount = useMemo(
    () => cart.reduce((acc, l) => acc + l.qty, 0),
    [cart]
  );

  const triggerToast = useCallback((msg: string) => {
    setToastText(msg);
    setTimeout(() => {
      setToastText((curr) => (curr === msg ? null : curr));
    }, 2200);
  }, []);

  const addDishToCart = useCallback(
    (
      item: MenuItem,
      optionLabel?: string,
      extraPrice = 0,
      qty = 1
    ) => {
      const defaultOpt = optionLabel ?? item.options?.[0]?.label;
      const key = `${item.id}::${defaultOpt ?? 'base'}`;
      const unitPrice = item.price + extraPrice;

      setCart((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) =>
            l.key === key ? { ...l, qty: l.qty + qty } : l
          );
        }
        return [
          ...prev,
          {
            key,
            item,
            optionLabel: defaultOpt,
            unitPrice,
            qty,
          },
        ];
      });
      triggerToast(UI_COPY[lang].toastAdded(lang === 'ar' ? item.arabicHint || item.name : item.name));
    },
    [lang, triggerToast]
  );

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      addDishToCart(item, item.options?.[0]?.label, item.options?.[0]?.extraPrice ?? 0, 1);
    },
    [addDishToCart]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  }, []);

  const scrollToSection = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen w-full" style={{ fontFamily: lang === 'ar' ? 'var(--font-arabic)' : 'var(--font-sans)' }}>
      {/* Dual-Morphing UNZUR-inspired Navigation with sleek EN/AR pill toggle */}
      <MorphingNav
        lang={lang}
        onToggleLang={toggleLang}
        portalProgress={portalProgress}
        cartCount={cartCount}
        onOpenMenuDrawer={() => setMenuDrawerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onScrollTop={() => scrollToSection('top')}
      />

      {/* 1. Scroll-Zoom Portal Hero flying straight through ToRINO's 'o' */}
      <HeroPortal
        lang={lang}
        onProgressChange={setPortalProgress}
        onExploreMenu={() => scrollToSection('signatures')}
      />

      {/* 2. Editorial Graph-Paper Best Sellers Carousel */}
      <main>
        <SignatureCarousel
          lang={lang}
          items={featuredItems}
          onQuickAdd={handleQuickAdd}
          onOpenDetails={setActiveDish}
        />

        {/* 3. Full Kitchen & Roastery Filterable Menu */}
        <FullMenuSection
          lang={lang}
          items={MENU_ITEMS}
          onQuickAdd={handleQuickAdd}
          onOpenDetails={setActiveDish}
        />

        {/* 4. Interactive Mood Craving Matcher + Table Booking + Footer */}
        <CravingExperience
          lang={lang}
          onQuickAdd={handleQuickAdd}
          onOpenDetails={setActiveDish}
        />
      </main>

      {/* Modals & Drawers */}
      <DishDetailsModal
        lang={lang}
        item={activeDish}
        onClose={() => setActiveDish(null)}
        onAddCustomized={addDishToCart}
      />

      <SearchModal
        lang={lang}
        open={searchOpen}
        items={MENU_ITEMS}
        onClose={() => setSearchOpen(false)}
        onSelectDish={setActiveDish}
        onQuickAdd={handleQuickAdd}
      />

      <NavDrawer
        lang={lang}
        open={menuDrawerOpen}
        onClose={() => setMenuDrawerOpen(false)}
        onNavigate={scrollToSection}
      />

      <OrderDrawer
        lang={lang}
        open={cartOpen}
        lines={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
      />

      {/* Quick Toast Notification */}
      {toastText && (
        <div className="fixed top-14 right-4 z-50 rounded-full bg-[#26140C] px-4 py-2 text-xs font-bold text-[#F4ECE1] shadow-xl ring-1 ring-[#E7CFA9]/30">
          ✓ {toastText}
        </div>
      )}
    </div>
  );
}
