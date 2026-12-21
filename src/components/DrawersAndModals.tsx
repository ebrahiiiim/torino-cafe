import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Flame,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { MenuItem, TORINO_INFO } from '@/data/menu';
import { TorinoWordmark } from './TorinoWordmark';

export interface CartLine {
  key: string;
  item: MenuItem;
  optionLabel?: string;
  unitPrice: number;
  qty: number;
}

/* --------------------- 1. ITEM DETAILS & CUSTOMIZE MODAL --------------------- */
export const DishDetailsModal: React.FC<{
  item: MenuItem | null;
  onClose: () => void;
  onAddCustomized: (item: MenuItem, optionLabel: string | undefined, extraPrice: number, qty: number) => void;
}> = ({ item, onClose, onAddCustomized }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedIdx(0);
    setQty(1);
  }, [item]);

  if (!item) return null;

  const chosenOption = item.options?.[selectedIdx];
  const unitPrice = item.price + (chosenOption?.extraPrice ?? 0);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[#5E3822]/20 bg-[#FAF5ED] p-5 text-[#26140C] shadow-2xl sm:rounded-3xl sm:p-7"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EADBC8]">
            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#26140C]/80 text-[#F4ECE1] transition hover:bg-[#26140C]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {(item.prepTime || item.calories) && (
            <div className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#B84A27]">
              <span>{item.category}</span>
              {item.prepTime && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-[#5E3822]">
                    <Clock className="h-3 w-3" /> {item.prepTime}
                  </span>
                </>
              )}
              {item.calories && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-[#5E3822]">
                    <Flame className="h-3 w-3" /> {item.calories}
                  </span>
                </>
              )}
            </div>
          )}
          {!item.prepTime && !item.calories && (
            <div className="mt-4 text-[11px] font-bold uppercase tracking-widest text-[#B84A27]">
              {item.category} · {item.tag}
            </div>
          )}

          <h3
            className="mt-1.5 text-2xl font-extrabold uppercase text-[#3B2114]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {item.name}
          </h3>
          {item.arabicHint && (
            <p className="text-xs font-semibold text-[#8A5636]" style={{ fontFamily: 'var(--font-arabic)' }}>
              {item.arabicHint}
            </p>
          )}
          <p className="mt-2.5 text-sm leading-relaxed text-[#5E3822]/85">{item.description}</p>

          {/* Ingredients chips */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.ingredients.map((ing) => (
              <span
                key={ing}
                className="rounded-full border border-[#5E3822]/15 bg-[#F4ECE1] px-3 py-1 text-[11px] font-semibold text-[#3B2114]"
              >
                {ing}
              </span>
            ))}
          </div>

          {/* Options */}
          {item.options && item.options.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#3B2114]">
                {item.optionsLabel ?? 'Customize'}
              </p>
              <div className="mt-2 space-y-2">
                {item.options.map((opt, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                        active
                          ? 'border-[#3B2114] bg-[#3B2114] text-[#F4ECE1]'
                          : 'border-[#5E3822]/20 bg-white/70 text-[#3B2114] hover:border-[#3B2114]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span>{opt.extraPrice > 0 ? `+${opt.extraPrice} EGP` : 'Included'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add Button */}
          <div className="mt-6 flex items-center gap-3 border-t border-[#5E3822]/12 pt-4">
            <div className="flex items-center rounded-full border border-[#5E3822]/25 px-2 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#3B2114] hover:bg-[#5E3822]/10"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-extrabold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#3B2114] hover:bg-[#5E3822]/10"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddCustomized(item, chosenOption?.label, chosenOption?.extraPrice ?? 0, qty);
                onClose();
              }}
              className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#3B2114] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#F4ECE1] transition hover:bg-[#B84A27]"
            >
              <span>Add to Order · {unitPrice * qty} EGP</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* --------------------- 2. INSTANT SEARCH MODAL --------------------- */
export const SearchModal: React.FC<{
  open: boolean;
  items: MenuItem[];
  onClose: () => void;
  onSelectDish: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}> = ({ open, items, onClose, onSelectDish, onQuickAdd }) => {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          (i.arabicHint && i.arabicHint.includes(query.trim()))
      )
    : items.slice(0, 5);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 pt-16 backdrop-blur-sm sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#5E3822]/20 bg-[#FAF5ED] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[#5E3822]/12 px-5 py-4">
          <Search className="h-4 w-4 text-[#5E3822]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pizza, pasta, pistachio latte, برجر..."
            className="flex-1 bg-transparent text-sm font-medium text-[#26140C] placeholder:text-[#5E3822]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5E3822] hover:bg-[#5E3822]/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-[#5E3822]/10 overflow-y-auto px-4 py-2">
          {matches.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5E3822]/70">
              No dishes matched "{query}". Try Truffle, Latte, or Tiramisu!
            </p>
          ) : (
            matches.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div
                  onClick={() => {
                    onClose();
                    onSelectDish(item);
                  }}
                  className="flex cursor-pointer items-center gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-xs font-extrabold uppercase text-[#3B2114]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#5E3822]/75">
                      {item.category} · {item.price} EGP
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onQuickAdd(item)}
                  className="rounded-full bg-[#3B2114] px-3.5 py-1.5 text-[11px] font-bold text-[#F4ECE1] hover:bg-[#B84A27]"
                >
                  + Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* --------------------- 3. NAVIGATION MENU DRAWER --------------------- */
export const NavDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}> = ({ open, onClose, onNavigate }) => {
  if (!open) return null;

  const links = [
    { label: 'Portal Home', sub: 'Back to 3D Stage', id: 'top' },
    { label: 'Best Sellers', sub: 'Signature Torino Picks', id: 'signatures' },
    { label: 'Full Menu', sub: 'Pizza · Pasta · Burgers · Coffee', id: 'full-menu' },
    { label: 'Flavor Matcher', sub: 'Interactive Mood Pairing', id: 'experience' },
    { label: 'Book a Table', sub: 'Instant Lounge Reservation', id: 'reserve' },
  ];

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm">
      <motion.aside
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'tween', duration: 0.28 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-sm flex-col justify-between bg-[#26140C] p-6 text-[#F4ECE1] shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between">
            <div className="w-28">
              <TorinoWordmark fill="#F4ECE1" cutoutFill="#26140C" />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4ECE1]/20 text-[#F4ECE1]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <ul className="mt-10 space-y-2">
            {links.map((l, idx) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate(l.id);
                  }}
                  className="group flex w-full items-baseline justify-between rounded-2xl border border-transparent px-3 py-3 text-left transition hover:border-[#F4ECE1]/15 hover:bg-[#3B2114]/60"
                >
                  <div>
                    <span className="mr-2.5 text-[11px] font-bold text-[#E59A59]">
                      0{idx + 1}
                    </span>
                    <span
                      className="text-xl font-extrabold uppercase tracking-tight"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {l.label}
                    </span>
                    <p className="mt-0.5 pl-6 text-xs text-[#E7CFA9]/65">{l.sub}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#F4ECE1]/12 bg-[#3B2114]/45 p-4 text-xs text-[#E7CFA9]/85">
          <p className="font-bold uppercase tracking-wider text-[#F4ECE1]">
            ToRINO Restaurant &amp; Cafe
          </p>
          <p className="mt-1">Open Daily · {TORINO_INFO.hours}</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {TORINO_INFO.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                className="rounded-full border border-[#F4ECE1]/15 bg-[#26140C]/80 px-2.5 py-1 text-[11px] font-semibold text-[#F4ECE1] hover:border-[#E59A59] hover:text-[#E59A59]"
              >
                {phone}
              </a>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-[#E7CFA9]/65">
            Complaints: <a href={`tel:${TORINO_INFO.complaintsPhone}`} className="underline">{TORINO_INFO.complaintsPhone}</a>
          </p>
        </div>
      </motion.aside>
    </div>
  );
};

/* --------------------- 4. ORDER / CART DRAWER --------------------- */
export const OrderDrawer: React.FC<{
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onClearCart: () => void;
}> = ({ open, lines, onClose, onUpdateQty, onClearCart }) => {
  const [orderType, setOrderType] = useState<'Dine-In' | 'Pickup' | 'Delivery'>('Delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const deliveryFee = orderType === 'Delivery' && subtotal > 0 ? 35 : 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'TORINO15') {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    const itemsText = lines
      .map(
        (l) =>
          `• ${l.qty}× ${l.item.arabicHint || l.item.name}${
            l.optionLabel ? ` (${l.optionLabel})` : ''
          } — ${l.unitPrice * l.qty} ج`
      )
      .join('\n');

    const details = [
      `طلب جديد — ToRINO Restaurant & Cafe`,
      `نوع الطلب: ${orderType}`,
      customerName ? `الاسم: ${customerName}` : '',
      customerPhone ? `الموبايل: ${customerPhone}` : '',
      orderType === 'Delivery' && customerAddress ? `العنوان: ${customerAddress}` : '',
      ``,
      `الأصناف:`,
      itemsText,
      ``,
      `المجموع الفرعي: ${subtotal} ج`,
      promoApplied ? `خصم TORINO15: -${discount} ج` : '',
      deliveryFee > 0 ? `التوصيل: ${deliveryFee} ج` : '',
      `الإجمالي: ${total} ج`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${TORINO_INFO.whatsappNumber}?text=${encodeURIComponent(details)}`,
      '_blank',
      'noopener,noreferrer'
    );

    setSubmitted(true);
    setTimeout(() => {
      onClearCart();
      setCustomerName('');
      setCustomerPhone('');
      setCustomerAddress('');
      setSubmitted(false);
      onClose();
    }, 2600);
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.28 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col justify-between bg-[#FAF5ED] p-6 text-[#26140C] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#5E3822]/15 pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B84A27]" />
            <h3
              className="text-lg font-extrabold uppercase text-[#3B2114]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              YOUR TORINO ORDER
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5E3822]/20 text-[#3B2114]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Order Mode Switch */}
        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-full bg-[#EADBC8]/70 p-1">
          {(['Delivery', 'Pickup', 'Dine-In'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setOrderType(mode)}
              className={`rounded-full py-2 text-xs font-bold transition ${
                orderType === mode
                  ? 'bg-[#3B2114] text-[#F4ECE1] shadow'
                  : 'text-[#5E3822] hover:text-[#26140C]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Items list */}
        <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-[#B84A27]" />
              <h4
                className="mt-3 text-xl font-extrabold uppercase text-[#3B2114]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                ORDER SENT TO KITCHEN!
              </h4>
              <p className="mt-1 text-sm text-[#5E3822]/80">
                Freshly firing up your Torino order ({orderType}).
              </p>
            </div>
          ) : lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-[#5E3822]/70">
              <ShoppingBag className="h-10 w-10 opacity-40" />
              <p className="mt-3 text-sm font-semibold">Your order tray is empty</p>
              <p className="mt-1 text-xs">Explore our wood-fired pizzas, pastas &amp; lattes!</p>
            </div>
          ) : (
            lines.map((line) => (
              <div
                key={line.key}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#5E3822]/12 bg-white/80 p-3"
              >
                <img
                  src={line.item.image}
                  alt={line.item.name}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-extrabold uppercase text-[#3B2114]">
                    {line.item.name}
                  </p>
                  {line.optionLabel && (
                    <p className="truncate text-[11px] text-[#8A5636]">{line.optionLabel}</p>
                  )}
                  <p className="mt-0.5 text-xs font-bold text-[#3B2114]">
                    {line.unitPrice * line.qty} EGP
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(line.key, -1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#5E3822]/20 text-[#3B2114]"
                  >
                    {line.qty === 1 ? <Trash2 className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                  </button>
                  <span className="w-5 text-center text-xs font-extrabold">{line.qty}</span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(line.key, 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#5E3822]/20 text-[#3B2114]"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Promo & Totals */}
        {lines.length > 0 && !submitted && (
          <div className="border-t border-[#5E3822]/15 pt-3.5">
            <div className="mb-3 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name"
                  className="rounded-xl border border-[#5E3822]/20 bg-white px-3 py-2 text-xs font-medium focus:border-[#3B2114] focus:outline-none"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone (010...)"
                  className="rounded-xl border border-[#5E3822]/20 bg-white px-3 py-2 text-xs font-medium focus:border-[#3B2114] focus:outline-none"
                />
              </div>
              {orderType === 'Delivery' && (
                <input
                  type="text"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Delivery Address (العنوان بالتفصيل)"
                  className="w-full rounded-xl border border-[#5E3822]/20 bg-white px-3 py-2 text-xs font-medium focus:border-[#3B2114] focus:outline-none"
                />
              )}
            </div>

            <div className="flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#5E3822]/20 bg-white px-3 py-2">
                <Tag className="h-3.5 w-3.5 text-[#8A5636]" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (TORINO15)"
                  className="w-full bg-transparent text-xs font-semibold uppercase focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={applyPromo}
                className="rounded-xl bg-[#EADBC8] px-4 py-2 text-xs font-extrabold text-[#3B2114] hover:bg-[#DFC9AE]"
              >
                {promoApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </div>

            <div className="mt-3 space-y-1 text-xs text-[#5E3822]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold">{subtotal} EGP</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-[#B84A27]">
                  <span>Promo (TORINO15 · 15%)</span>
                  <span className="font-bold">-{discount} EGP</span>
                </div>
              )}
              {deliveryFee > 0 && (
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-bold">{deliveryFee} EGP</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#5E3822]/12 pt-2 text-base font-extrabold text-[#26140C]">
                <span>Total</span>
                <span>{total} EGP</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#3B2114] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#F4ECE1] shadow-lg transition hover:bg-[#B84A27]"
            >
              Order via WhatsApp · {total} EGP
            </button>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-[#5E3822]/80">
              <span>Or call:</span>
              {TORINO_INFO.phones.map((p) => (
                <a key={p} href={`tel:${p}`} className="font-bold underline underline-offset-2 hover:text-[#B84A27]">
                  {p}
                </a>
              ))}
            </div>
          </div>
        )}
      </motion.aside>
    </div>
  );
};
