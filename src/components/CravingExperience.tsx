import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Phone, Plus, Sparkles, Users } from 'lucide-react';
import { Lang, UI_COPY } from '@/data/i18n';
import { MENU_ITEMS, MOOD_PAIRINGS, MenuItem, TORINO_INFO } from '@/data/menu';
import { TorinoWordmark } from './TorinoWordmark';

interface CravingExperienceProps {
  lang: Lang;
  onQuickAdd: (item: MenuItem) => void;
  onOpenDetails: (item: MenuItem) => void;
}

export const CravingExperience: React.FC<CravingExperienceProps> = ({
  lang,
  onQuickAdd,
  onOpenDetails,
}) => {
  const t = UI_COPY[lang];
  const [selectedMood, setSelectedMood] = useState<(typeof MOOD_PAIRINGS)[number]['id']>('savory');
  const [guests, setGuests] = useState('2 Guests');
  const [timeSlot, setTimeSlot] = useState('8:30 PM');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [reserved, setReserved] = useState(false);

  const activePairing =
    MOOD_PAIRINGS.find((m) => m.id === selectedMood) ?? MOOD_PAIRINGS[0];
  const matchedDish =
    MENU_ITEMS.find((i) => i.id === activePairing.recommendedId) ?? MENU_ITEMS[0];

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `حجز طاولة — ToRINO Restaurant & Cafe\n` +
        `الاسم: ${guestName}\n` +
        `الموبايل: ${guestPhone}\n` +
        `عدد الأفراد: ${guests}\n` +
        `الموعد: ${timeSlot}`
    );
    window.open(`https://wa.me/${TORINO_INFO.whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
    setReserved(true);
    setTimeout(() => setReserved(false), 4500);
    setGuestName('');
    setGuestPhone('');
  };

  return (
    <>
      {/* Interactive Mood / Craving Matcher + Table Booking */}
      <section
        id="experience"
        className="relative z-20 bg-[#26140C] px-4 py-20 text-[#F4ECE1] sm:px-8 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Craving Matcher */}
          <div className="rounded-3xl border border-[#F4ECE1]/14 bg-[#3B2114]/55 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#C97A3E]/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E7CFA9]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.matcherBadge}</span>
            </div>

            <h2
              className="mt-4 text-2xl font-extrabold uppercase leading-tight sm:text-4xl"
              style={{ fontFamily: lang === 'ar' ? 'var(--font-arabic)' : 'var(--font-display)' }}
            >
              {t.matcherTitle1}
              <br />
              {t.matcherTitle2}
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {MOOD_PAIRINGS.map((m) => {
                const active = m.id === selectedMood;
                const copy = t.moods[m.id];
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMood(m.id)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-[#E7CFA9] bg-[#F4ECE1] text-[#26140C] shadow-lg'
                        : 'border-[#F4ECE1]/15 bg-[#26140C]/45 text-[#F4ECE1] hover:border-[#F4ECE1]/35'
                    }`}
                  >
                    <span className="text-xl">{m.emoji}</span>
                    <p className={`mt-1.5 text-xs font-extrabold uppercase tracking-wider sm:text-sm ${lang === 'ar' ? 'text-right' : ''}`}>
                      {copy.label}
                    </p>
                    <p
                      className={`mt-0.5 text-[11px] ${lang === 'ar' ? 'text-right' : ''} ${
                        active ? 'text-[#5E3822]' : 'text-[#E7CFA9]/70'
                      }`}
                    >
                      {copy.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Matched Dish Highlight */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F4ECE1]/15 bg-[#26140C]/75 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <img
                  src={matchedDish.image}
                  alt={matchedDish.name}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E59A59]">
                    {t.perfectMatch} · {matchedDish.price} {t.currency}
                  </span>
                  <h3
                    onClick={() => onOpenDetails(matchedDish)}
                    className="cursor-pointer text-base font-extrabold uppercase text-[#F4ECE1] hover:underline sm:text-lg"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {matchedDish.name}
                  </h3>
                  {matchedDish.arabicHint && (
                    <p
                      className="text-xs text-[#E7CFA9]/80"
                      style={{ fontFamily: 'var(--font-arabic)' }}
                    >
                      {matchedDish.arabicHint}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onQuickAdd(matchedDish)}
                className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#F4ECE1] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#26140C] transition hover:bg-[#E7CFA9] sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                <span>{t.addMatch}</span>
              </button>
            </div>
          </div>

          {/* Right: Quick Table Reservation */}
          <div
            id="reserve"
            className="rounded-3xl border border-[#F4ECE1]/14 bg-[#1C0E08] p-6 sm:p-8 lg:col-span-5"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E59A59]">
              {t.loungeBadge}
            </span>
            <h3
              className="mt-2 text-2xl font-extrabold uppercase text-[#F4ECE1] sm:text-3xl"
              style={{ fontFamily: lang === 'ar' ? 'var(--font-arabic)' : 'var(--font-display)' }}
            >
              {t.bookTitle}
            </h3>
            <p className="mt-1.5 text-xs text-[#E7CFA9]/75 sm:text-sm">
              {t.bookSub}
            </p>

            <form onSubmit={handleReserve} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#E7CFA9]/70">
                    <Users className="h-3 w-3" /> {t.guestsLabel}
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-[#F4ECE1]/15 bg-[#26140C] px-3 py-2.5 text-xs font-semibold text-[#F4ECE1] focus:border-[#E7CFA9] focus:outline-none"
                  >
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>8+ Group Table</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#E7CFA9]/70">
                    <Clock className="h-3 w-3" /> {t.tonightLabel}
                  </span>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full rounded-xl border border-[#F4ECE1]/15 bg-[#26140C] px-3 py-2.5 text-xs font-semibold text-[#F4ECE1] focus:border-[#E7CFA9] focus:outline-none"
                  >
                    <option>7:00 PM</option>
                    <option>8:30 PM</option>
                    <option>10:00 PM</option>
                    <option>11:30 PM</option>
                  </select>
                </label>
              </div>

              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={t.yourName}
                className="w-full rounded-xl border border-[#F4ECE1]/15 bg-[#26140C] px-4 py-3 text-sm text-[#F4ECE1] placeholder:text-[#E7CFA9]/40 focus:border-[#E7CFA9] focus:outline-none"
              />

              <input
                type="tel"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                className="w-full rounded-xl border border-[#F4ECE1]/15 bg-[#26140C] px-4 py-3 text-sm text-[#F4ECE1] placeholder:text-[#E7CFA9]/40 focus:border-[#E7CFA9] focus:outline-none"
              />

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#C97A3E] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#180C07] transition hover:bg-[#E7CFA9]"
              >
                {reserved ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{t.reservedMsg(timeSlot)}</span>
                  </>
                ) : (
                  <>
                    <Calendar className="h-4 w-4" />
                    <span>{t.confirmReserve}</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 space-y-3 border-t border-[#F4ECE1]/10 pt-4 text-[11px] text-[#E7CFA9]/80">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#E59A59]" />
                  {t.openDaily} {lang === 'ar' ? TORINO_INFO.hoursAr : TORINO_INFO.hours}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[#E59A59]">
                  <Phone className="h-3 w-3" />
                  <span className="font-bold uppercase tracking-wider">{t.orderWord}</span>
                </span>
                {TORINO_INFO.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="rounded-full border border-[#F4ECE1]/15 bg-[#26140C] px-2.5 py-1 font-semibold tracking-wide text-[#F4ECE1] transition hover:border-[#E59A59] hover:text-[#E59A59]"
                  >
                    {phone}
                  </a>
                ))}
              </div>
              <p className="text-[11px] text-[#E7CFA9]/65">
                {t.complaints}{' '}
                <a href={`tel:${TORINO_INFO.complaintsPhone}`} className="font-semibold text-[#F4ECE1] underline underline-offset-2 hover:text-[#E59A59]">
                  {TORINO_INFO.complaintsPhone}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Footer Wordmark */}
        <footer className="mx-auto mt-20 max-w-6xl border-t border-[#F4ECE1]/12 pt-12 pb-16">
          <div className="mx-auto max-w-4xl opacity-95">
            <TorinoWordmark fill="#E7CFA9" cutoutFill="#26140C" />
          </div>
          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#E7CFA9]/60 sm:flex-row">
            <p>{t.footerRights}</p>
            <p>{t.footerMade}</p>
          </div>
        </footer>
      </section>
    </>
  );
};
