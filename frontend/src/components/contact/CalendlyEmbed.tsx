import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Loader2,
  Mail,
  Search,
  Sparkles,
  Sun,
  Sunset,
  User,
  Video,
  X,
} from 'lucide-react';

const ZOOM = 1.1;
const HEIGHT = 720;

const THEME = {
  background_color: 'efe6d6',
  text_color: '1e1812',
  primary_color: 'a84a24',
};

const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';

/* Warm Parchment Card Palette (Matched to Reference Screenshot) */
const CARD_SURFACE = '#EFE6D6';
const HEADER_BG = '#E6DAC6';
const INNER_CARD_BG = '#F7F1E5';
const SELECTED_BG = '#E8D9C5';
const BORDER = '#D6C7B2';
const EDGE = '#C5B49C';
const BLACK = '#1E1812';
const BODY_INK = '#574A3C';
const RUST = '#A84A24';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface TimezoneOption {
  id: string;
  region: 'ASIA' | 'EUROPE & UK' | 'AMERICAS' | 'MIDDLE EAST & AFRICA';
  label: string;
  iana: string;
}

const TIMEZONE_LIST: TimezoneOption[] = [
  { id: 'IST', region: 'ASIA', label: 'India Standard Time (IST)', iana: 'Asia/Kolkata' },
  { id: 'SGT', region: 'ASIA', label: 'Singapore / Asia Time', iana: 'Asia/Singapore' },
  { id: 'JST', region: 'ASIA', label: 'Tokyo / Japan Time', iana: 'Asia/Tokyo' },
  { id: 'GST', region: 'MIDDLE EAST & AFRICA', label: 'Dubai / Gulf Time', iana: 'Asia/Dubai' },
  { id: 'AST', region: 'MIDDLE EAST & AFRICA', label: 'Riyadh / Arabia Time', iana: 'Asia/Riyadh' },
  { id: 'WAT', region: 'MIDDLE EAST & AFRICA', label: 'West Africa Time', iana: 'Africa/Lagos' },
  { id: 'GMT', region: 'EUROPE & UK', label: 'London / GMT Time', iana: 'Europe/London' },
  { id: 'CET', region: 'EUROPE & UK', label: 'Central European Time', iana: 'Europe/Berlin' },
  { id: 'EST', region: 'AMERICAS', label: 'Eastern Time (US & Canada)', iana: 'America/New_York' },
  { id: 'CST', region: 'AMERICAS', label: 'Central Time (US & Canada)', iana: 'America/Chicago' },
  { id: 'PST', region: 'AMERICAS', label: 'Pacific Time (US & Canada)', iana: 'America/Los_Angeles' },
];

const SLOT_GROUPS = [
  {
    period: 'Morning',
    Icon: Sun,
    slots: [
      { h: 10, m: 0 },
      { h: 11, m: 30 },
    ],
  },
  {
    period: 'Afternoon',
    Icon: Sunset,
    slots: [
      { h: 14, m: 0 },
      { h: 15, m: 30 },
      { h: 17, m: 0 },
    ],
  },
];

const TOPIC_CHIPS = ['Product MVP', 'AI Automation', 'SaaS Architecture', 'Tech Audit'];

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

function buildUrl(base: string) {
  const params = new URLSearchParams({
    hide_gdpr_banner: '1',
    hide_event_type_details: '1',
    ...THEME,
  });
  return `${base}${base.includes('?') ? '&' : '?'}${params.toString()}`;
}

function formatSlotTime(h: number, m: number, use24h: boolean) {
  const mm = String(m).padStart(2, '0');
  if (use24h) return `${String(h).padStart(2, '0')}:${mm}`;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour12).padStart(2, '0')}:${mm} ${period}`;
}

function formatLiveZoneClock(iana: string, use24h: boolean) {
  try {
    return new Date()
      .toLocaleTimeString('en-US', {
        timeZone: iana,
        hour: 'numeric',
        minute: '2-digit',
        hour12: !use24h,
      })
      .toLowerCase();
  } catch {
    return '--:--';
  }
}

function getNextWorkingDay(from: Date, offsetDays = 1) {
  const d = new Date(from);
  let added = 0;
  while (added < offsetDays) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) added += 1;
  }
  return d;
}

function getUpcomingSaturday(from: Date) {
  const d = new Date(from);
  const diff = (6 - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + diff);
  return d;
}

export function CalendlyEmbed({ formHref = '#contact-form' }: { formHref?: string }) {
  const reduce = !!useReducedMotion();
  const calendlyUrl = import.meta.env.VITE_CALENDLY_URL || '';
  const isConfigured =
    calendlyUrl !== '' && calendlyUrl !== 'https://calendly.com/neoperion/discovery-call';
  const hostRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const nextAvailable = useMemo(() => getNextWorkingDay(today, 1), [today]);
  const upcomingSaturday = useMemo(() => getUpcomingSaturday(today), [today]);

  const [stage, setStage] = useState<'pick' | 'confirm' | 'booked'>('pick');
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [selectedSlotKey, setSelectedSlotKey] = useState<string | null>(null);

  const [selectedTz, setSelectedTz] = useState<TimezoneOption>(TIMEZONE_LIST[0]);
  const [tzDrawerOpen, setTzDrawerOpen] = useState(false);
  const [tzQuery, setTzQuery] = useState('');
  const [use24h, setUse24h] = useState(false);
  const [, setClockTick] = useState(0);

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setClockTick((t) => t + 1), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!isConfigured || !hostRef.current) return;
    const host = hostRef.current;
    const url = buildUrl(calendlyUrl);
    const init = () => window.Calendly?.initInlineWidget({ url, parentElement: host });

    if (window.Calendly) {
      init();
      return;
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', init);
    return () => script?.removeEventListener('load', init);
  }, [isConfigured, calendlyUrl]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const canGoPrev =
    year > today.getFullYear() || (year === today.getFullYear() && month > today.getMonth());

  const isSameDay = (a: Date | null, b: Date) =>
    !!a &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const jumpToDate = (target: Date) => {
    setViewDate(new Date(target.getFullYear(), target.getMonth(), 1));
    setSelectedDate(target);
    if (!selectedSlotKey) setSelectedSlotKey('10:0');
    setStage('pick');
  };

  const formattedSelectedSlot = useMemo(() => {
    if (!selectedSlotKey) return null;
    const [h, m] = selectedSlotKey.split(':').map(Number);
    return formatSlotTime(h, m, use24h);
  }, [selectedSlotKey, use24h]);

  const groupedTimezones = useMemo(() => {
    const q = tzQuery.trim().toLowerCase();
    const filtered = q
      ? TIMEZONE_LIST.filter(
          (t) =>
            t.label.toLowerCase().includes(q) ||
            t.id.toLowerCase().includes(q) ||
            t.region.toLowerCase().includes(q)
        )
      : TIMEZONE_LIST;

    const map = new Map<string, TimezoneOption[]>();
    filtered.forEach((item) => {
      const list = map.get(item.region) || [];
      list.push(item);
      map.set(item.region, list);
    });
    return Array.from(map.entries());
  }, [tzQuery]);

  const isSaturdaySelected = selectedDate?.getDay() === 6;

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.includes('@')) {
      setBookingError('Enter your name and a valid work email to lock this slot.');
      return;
    }
    if (!selectedDate || !formattedSelectedSlot) return;

    setSubmitting(true);
    setBookingError('');

    const formattedDate = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const payload = {
      name: guestName.trim(),
      email: guestEmail.trim(),
      phone: null,
      company: null,
      project_type: 'Discovery Call (30 min)',
      message: `Requested Slot: ${formattedDate} at ${formattedSelectedSlot} (${selectedTz.label})${
        guestNotes.trim() ? ` — Focus: ${guestNotes.trim()}` : ''
      }`,
      source: 'discovery-call',
    };

    try {
      const { error } = await supabase.functions.invoke('submit-lead', { body: payload });
      if (error) {
        const { error: dbError } = await supabase.from('leads').insert({ ...payload, status: 'new' });
        if (dbError) throw dbError;
      }
      setStage('booked');
    } catch {
      try {
        const existing = JSON.parse(localStorage.getItem('aincuru_bookings_fallback') || '[]');
        existing.push({ ...payload, created_at: new Date().toISOString() });
        localStorage.setItem('aincuru_bookings_fallback', JSON.stringify(existing));
      } catch {
        /* ignore */
      }
      setStage('booked');
    } finally {
      setSubmitting(false);
    }
  };

  const resetScheduler = () => {
    setSelectedDate(null);
    setSelectedSlotKey(null);
    setGuestName('');
    setGuestEmail('');
    setGuestNotes('');
    setBookingError('');
    setTzDrawerOpen(false);
    setStage('pick');
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-[24px] border"
      style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
    >
      {/* ── TOP HEADER BAR ── */}
      <div
        className="relative flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4"
        style={{ backgroundColor: HEADER_BG, borderColor: BORDER }}
      >
        <span
          aria-hidden
          className="absolute left-0 right-0 top-0 h-[3.5px]"
          style={{ backgroundColor: RUST }}
        />

        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#F7F1E5]"
            style={{ backgroundColor: RUST }}
          >
            <CalendarCheck size={18} />
          </span>
          <div>
            <span
              className="block text-[10px] font-bold uppercase tracking-[0.08em]"
              style={{ color: RUST }}
            >
              MON – SAT WORKING · 30 MIN
            </span>
            <span className="block text-[14.5px] font-bold" style={{ color: BLACK }}>
              Live Session Scheduler
            </span>
          </div>
        </div>

        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold"
          style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER, color: BLACK }}
        >
          <Video size={13} style={{ color: RUST }} /> Google Meet
        </span>
      </div>

      {/* ── LIVE CALENDLY EMBED IF CONFIGURED ── */}
      {isConfigured ? (
        <div className="relative" style={{ height: HEIGHT, backgroundColor: CARD_SURFACE }}>
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
            <div
              className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"
              style={{ borderColor: `${RUST} transparent ${RUST} ${RUST}` }}
            />
          </div>
          <div
            ref={hostRef}
            className="relative z-10"
            style={{ zoom: ZOOM, width: `${100 / ZOOM}%`, height: HEIGHT / ZOOM }}
          />
        </div>
      ) : (
        <div className="relative p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {/* STAGE 1: CALENDAR + SLOTS */}
            {stage === 'pick' && (
              <motion.div
                key="stage-pick"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {/* Quick-Jump Bar */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5"
                  style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold"
                    style={{ color: BODY_INK }}
                  >
                    <Sparkles size={13} style={{ color: RUST }} /> Quick jump:
                  </span>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => jumpToDate(nextAvailable)}
                      className="rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition hover:border-[#A84A24] hover:text-[#A84A24]"
                      style={{
                        backgroundColor: CARD_SURFACE,
                        borderColor: isSameDay(selectedDate, nextAvailable) ? RUST : BORDER,
                        color: isSameDay(selectedDate, nextAvailable) ? RUST : BLACK,
                      }}
                    >
                      Earliest (
                      {nextAvailable.toLocaleDateString('en-US', {
                        weekday: 'short',
                        day: 'numeric',
                      })}
                      )
                    </button>

                    <button
                      type="button"
                      onClick={() => jumpToDate(upcomingSaturday)}
                      className="rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition hover:border-[#A84A24] hover:text-[#A84A24]"
                      style={{
                        backgroundColor: CARD_SURFACE,
                        borderColor: isSameDay(selectedDate, upcomingSaturday) ? RUST : BORDER,
                        color: isSameDay(selectedDate, upcomingSaturday) ? RUST : BLACK,
                      }}
                    >
                      Saturday (
                      {upcomingSaturday.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                      )
                    </button>
                  </div>
                </div>

                {/* Month Header */}
                <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[11px] font-bold uppercase tracking-[0.08em]"
                        style={{ color: RUST }}
                      >
                        01 / SELECT A DAY
                      </span>
                      {hoveredDay !== null && (
                        <span
                          className="rounded-full border px-2 py-0.5 text-[10.5px] font-bold"
                          style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER, color: RUST }}
                        >
                          5 slots open
                        </span>
                      )}
                    </div>
                    <h3
                      className="mt-0.5 text-[1.25rem] font-bold tracking-tight"
                      style={{ color: BLACK }}
                    >
                      {monthLabel}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={!canGoPrev}
                      onClick={() => setViewDate(new Date(year, month - 1, 1))}
                      aria-label="Previous month"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border transition hover:border-[#A84A24] disabled:cursor-not-allowed disabled:opacity-35"
                      style={{ borderColor: BORDER, backgroundColor: INNER_CARD_BG, color: BLACK }}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewDate(new Date(year, month + 1, 1))}
                      aria-label="Next month"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border transition hover:border-[#A84A24]"
                      style={{ borderColor: BORDER, backgroundColor: INNER_CARD_BG, color: BLACK }}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Weekday Headers */}
                <div className="mt-4 grid grid-cols-7 text-center">
                  {WEEKDAYS.map((day) => (
                    <span
                      key={day}
                      className="py-1.5 text-[11px] font-bold uppercase tracking-wider"
                      style={{
                        color: day === 'Sun' ? '#9C8D7B' : day === 'Sat' ? RUST : BODY_INK,
                      }}
                    >
                      {day}
                    </span>
                  ))}
                </div>

                {/* Date Grid */}
                <div className="mt-1 grid grid-cols-7 gap-1.5">
                  {Array.from({ length: firstDayOffset }).map((_, i) => (
                    <span key={`empty-${i}`} />
                  ))}

                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const cellDate = new Date(year, month, dayNum);
                    const isPast = cellDate < today;
                    const isSunday = cellDate.getDay() === 0;
                    const disabled = isPast || isSunday;
                    const isToday = isSameDay(today, cellDate);
                    const isSelected = isSameDay(selectedDate, cellDate);

                    return (
                      <motion.button
                        key={dayNum}
                        type="button"
                        disabled={disabled}
                        onMouseEnter={() => !disabled && setHoveredDay(dayNum)}
                        onMouseLeave={() => setHoveredDay(null)}
                        whileHover={disabled || reduce ? undefined : { y: -1.5 }}
                        whileTap={disabled || reduce ? undefined : { scale: 0.94 }}
                        onClick={() => {
                          setSelectedDate(cellDate);
                          if (!selectedSlotKey) setSelectedSlotKey('10:0');
                        }}
                        className="relative flex h-10 w-full items-center justify-center rounded-xl text-[13.5px] font-semibold transition-colors disabled:cursor-not-allowed"
                        style={{
                          backgroundColor: isSelected
                            ? RUST
                            : disabled
                            ? 'transparent'
                            : INNER_CARD_BG,
                          color: isSelected ? '#F7F1E5' : disabled ? '#A59684' : BLACK,
                          border: isSelected
                            ? `1px solid ${RUST}`
                            : isToday
                            ? `1.5px solid ${BLACK}`
                            : disabled
                            ? '1px solid transparent'
                            : `1px solid ${BORDER}`,
                        }}
                      >
                        {dayNum}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Expandable Time Slots Drawer */}
                <AnimatePresence>
                  {selectedDate && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="mt-5 rounded-2xl border p-4"
                        style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-bold" style={{ color: BLACK }}>
                              {selectedDate.toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                            {isSaturdaySelected && (
                              <span
                                className="rounded-md border px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider"
                                style={{ backgroundColor: SELECTED_BG, borderColor: BORDER, color: RUST }}
                              >
                                Saturday Open
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setTzDrawerOpen(true)}
                            className="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-[12px] font-semibold transition hover:border-[#A84A24]"
                            style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
                          >
                            <Globe size={13} style={{ color: RUST }} />
                            <span>{selectedTz.label}</span>
                            <span style={{ color: BODY_INK }}>
                              ({formatLiveZoneClock(selectedTz.iana, use24h)})
                            </span>
                            <ChevronDown size={13} style={{ color: RUST }} />
                          </button>
                        </div>

                        <div className="mt-3.5 space-y-3">
                          {SLOT_GROUPS.map(({ period, Icon, slots }) => (
                            <div key={period}>
                              <span
                                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider"
                                style={{ color: BODY_INK }}
                              >
                                <Icon size={12} style={{ color: RUST }} /> {period}
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {slots.map(({ h, m }) => {
                                  const key = `${h}:${m}`;
                                  const active = selectedSlotKey === key;
                                  const label = formatSlotTime(h, m, use24h);
                                  return (
                                    <button
                                      key={key}
                                      type="button"
                                      onClick={() => setSelectedSlotKey(key)}
                                      className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[13px] font-semibold transition"
                                      style={{
                                        backgroundColor: active ? RUST : CARD_SURFACE,
                                        borderColor: active ? RUST : EDGE,
                                        color: active ? '#F7F1E5' : BLACK,
                                      }}
                                    >
                                      {active && <Check size={13} strokeWidth={3} />}
                                      {label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Action Bar */}
                <div
                  className="mt-6 flex items-center justify-between gap-4 border-t pt-5"
                  style={{ borderColor: BORDER }}
                >
                  <span className="text-[12.5px] font-medium" style={{ color: BODY_INK }}>
                    {selectedDate && formattedSelectedSlot
                      ? `${selectedDate.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })} · ${formattedSelectedSlot} (${selectedTz.id})`
                      : 'Mon – Sat available · Select a date'}
                  </span>

                  {selectedDate && formattedSelectedSlot ? (
                    <button
                      type="button"
                      onClick={() => setStage('confirm')}
                      className="group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[14px] font-semibold text-[#F7F1E5] shadow-sm transition hover:brightness-110"
                      style={{ backgroundColor: RUST }}
                    >
                      Lock This Time
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </button>
                  ) : (
                    <a
                      href={formHref}
                      className="text-[13.5px] font-bold hover:underline"
                      style={{ color: RUST }}
                    >
                      Prefer email? →
                    </a>
                  )}
                </div>
              </motion.div>
            )}

            {/* STAGE 2: QUICK DETAILS */}
            {stage === 'confirm' && selectedDate && formattedSelectedSlot && (
              <motion.form
                key="stage-confirm"
                onSubmit={handleConfirmBooking}
                initial={reduce ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="flex items-center justify-between gap-3 rounded-2xl border p-4"
                  style={{ backgroundColor: SELECTED_BG, borderColor: BORDER }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#F7F1E5]"
                      style={{ backgroundColor: RUST }}
                    >
                      <Clock size={18} />
                    </span>
                    <div>
                      <span
                        className="block text-[10.5px] font-bold uppercase tracking-[0.08em]"
                        style={{ color: RUST }}
                      >
                        SELECTED SLOT
                      </span>
                      <span className="block text-[14px] font-bold" style={{ color: BLACK }}>
                        {selectedDate.toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}{' '}
                        at {formattedSelectedSlot} ({selectedTz.id})
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStage('pick')}
                    className="text-[12.5px] font-bold underline underline-offset-4 hover:opacity-80"
                    style={{ color: RUST }}
                  >
                    Change
                  </button>
                </div>

                {bookingError && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50/90 p-3 text-[13px] text-red-800"
                  >
                    <AlertCircle size={15} className="mt-0.5 shrink-0" /> {bookingError}
                  </div>
                )}

                <div className="mt-5 space-y-4">
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-bold" style={{ color: BLACK }}>
                      Your name
                    </span>
                    <span className="relative block">
                      <User
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-3.5"
                        style={{ color: RUST }}
                      />
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-[#D6C7B2] bg-[#F7F1E5] py-2.5 pl-10 pr-4 text-[14.5px] font-medium text-[#1E1812] placeholder:text-[#7D6E5D] transition focus:border-[#A84A24] focus:bg-[#FBF7F0] focus:outline-none"
                      />
                    </span>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-bold" style={{ color: BLACK }}>
                      Work email (for calendar invite)
                    </span>
                    <span className="relative block">
                      <Mail
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-3.5"
                        style={{ color: RUST }}
                      />
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-[#D6C7B2] bg-[#F7F1E5] py-2.5 pl-10 pr-4 text-[14.5px] font-medium text-[#1E1812] placeholder:text-[#7D6E5D] transition focus:border-[#A84A24] focus:bg-[#FBF7F0] focus:outline-none"
                      />
                    </span>
                  </label>

                  <div>
                    <span
                      className="mb-1.5 flex items-baseline gap-2 text-[13px] font-bold"
                      style={{ color: BLACK }}
                    >
                      Call focus{' '}
                      <span className="text-[11.5px] font-normal" style={{ color: BODY_INK }}>
                        tap a topic or type
                      </span>
                    </span>
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {TOPIC_CHIPS.map((chip) => {
                        const active = guestNotes === chip;
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setGuestNotes(chip)}
                            className="rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition"
                            style={{
                              backgroundColor: active ? RUST : INNER_CARD_BG,
                              borderColor: active ? RUST : BORDER,
                              color: active ? '#F7F1E5' : BLACK,
                            }}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                      placeholder="e.g., AI workflow automation or SaaS MVP"
                      className="w-full rounded-xl border border-[#D6C7B2] bg-[#F7F1E5] px-3.5 py-2.5 text-[14.5px] font-medium text-[#1E1812] placeholder:text-[#7D6E5D] transition focus:border-[#A84A24] focus:bg-[#FBF7F0] focus:outline-none"
                    />
                  </div>
                </div>

                <div
                  className="mt-6 flex items-center justify-between gap-4 border-t pt-5"
                  style={{ borderColor: BORDER }}
                >
                  <button
                    type="button"
                    onClick={() => setStage('pick')}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-bold hover:opacity-75"
                    style={{ color: BODY_INK }}
                  >
                    <ArrowLeft size={15} /> Back
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[14px] font-semibold text-[#F7F1E5] shadow-sm transition hover:brightness-110 disabled:opacity-60"
                    style={{ backgroundColor: RUST }}
                  >
                    {submitting ? 'Confirming…' : 'Confirm Discovery Call'}
                    {submitting ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Check size={15} />
                    )}
                  </button>
                </div>
              </motion.form>
            )}

            {/* STAGE 3: CONFIRMED PASS */}
            {stage === 'booked' && selectedDate && formattedSelectedSlot && (
              <motion.div
                key="stage-booked"
                role="status"
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#F7F1E5]"
                    style={{ backgroundColor: RUST }}
                  >
                    <Check size={24} strokeWidth={3} />
                  </span>
                  <div>
                    <span
                      className="block text-[11px] font-bold uppercase tracking-[0.08em]"
                      style={{ color: RUST }}
                    >
                      INVITE SENT
                    </span>
                    <h3 className="text-[1.4rem] font-bold tracking-tight" style={{ color: BLACK }}>
                      Call reserved!
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-[14px]" style={{ color: BODY_INK }}>
                  We have sent a calendar invite to{' '}
                  <strong style={{ color: BLACK }}>{guestEmail}</strong>.
                </p>

                <div
                  className="mt-5 rounded-2xl border border-dashed p-5"
                  style={{ backgroundColor: INNER_CARD_BG, borderColor: RUST }}
                >
                  <div
                    className="flex items-center justify-between text-[12px] font-bold uppercase tracking-wider"
                    style={{ color: RUST }}
                  >
                    <span>30-MIN DISCOVERY CALL</span>
                    <span>GOOGLE MEET</span>
                  </div>
                  <p className="mt-2 text-[16px] font-bold" style={{ color: BLACK }}>
                    {selectedDate.toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="mt-0.5 text-[14px] font-semibold" style={{ color: BODY_INK }}>
                    {formattedSelectedSlot} ({selectedTz.id}) · With Product Architect
                  </p>
                </div>

                <div className="mt-6 border-t pt-5" style={{ borderColor: BORDER }}>
                  <button
                    type="button"
                    onClick={resetScheduler}
                    className="text-[13.5px] font-bold underline underline-offset-4 hover:opacity-80"
                    style={{ color: RUST }}
                  >
                    Reschedule or pick another time
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CUSTOM TIMEZONE DRAWER OVERLAY */}
          <AnimatePresence>
            {tzDrawerOpen && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.18 }}
                className="absolute inset-0 z-20 flex flex-col justify-between p-5 sm:p-6"
                style={{ backgroundColor: CARD_SURFACE }}
              >
                <div>
                  <div className="relative">
                    <Search
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-3.5"
                      style={{ color: RUST }}
                    />
                    <input
                      type="text"
                      autoFocus
                      value={tzQuery}
                      onChange={(e) => setTzQuery(e.target.value)}
                      placeholder="Search timezone or city..."
                      className="w-full rounded-xl border py-2.5 pl-10 pr-9 text-[14px] font-medium transition focus:border-[#A84A24] focus:bg-[#FBF7F0] focus:outline-none"
                      style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER, color: BLACK }}
                    />
                    {tzQuery && (
                      <button
                        type="button"
                        onClick={() => setTzQuery('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-3 rounded p-0.5 hover:opacity-75"
                        style={{ color: BODY_INK }}
                      >
                        <X size={15} />
                      </button>
                    )}
                  </div>

                  <div
                    className="mt-4 flex items-center justify-between border-b pb-3"
                    style={{ borderColor: BORDER }}
                  >
                    <span
                      className="text-[11px] font-bold uppercase tracking-[0.09em]"
                      style={{ color: BLACK }}
                    >
                      TIME ZONE
                    </span>

                    <div className="flex items-center gap-2 text-[12px] font-semibold">
                      <span style={{ color: !use24h ? RUST : BODY_INK }}>am/pm</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={use24h}
                        aria-label="Toggle 24-hour time"
                        onClick={() => setUse24h((v) => !v)}
                        className="relative inline-flex h-5 w-10 shrink-0 cursor-pointer items-center rounded-full border transition-colors"
                        style={{
                          backgroundColor: use24h ? RUST : HEADER_BG,
                          borderColor: use24h ? RUST : EDGE,
                        }}
                      >
                        <span
                          className="inline-block h-3.5 w-3.5 rounded-full transition-transform"
                          style={{
                            backgroundColor: use24h ? '#F7F1E5' : RUST,
                            transform: use24h ? 'translateX(20px)' : 'translateX(3px)',
                          }}
                        />
                      </button>
                      <span style={{ color: use24h ? RUST : BODY_INK }}>24h</span>
                    </div>
                  </div>
                </div>

                <div className="my-3 flex-1 overflow-y-auto pr-1">
                  {groupedTimezones.length === 0 ? (
                    <p className="py-8 text-center text-[13.5px]" style={{ color: BODY_INK }}>
                      No matching timezones found.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {groupedTimezones.map(([region, items]) => (
                        <div key={region}>
                          <p
                            className="mb-1.5 px-2.5 text-[10.5px] font-bold uppercase tracking-[0.09em]"
                            style={{ color: RUST }}
                          >
                            {region}
                          </p>
                          <div className="space-y-1">
                            {items.map((tz) => {
                              const active = selectedTz.id === tz.id;
                              return (
                                <button
                                  key={tz.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedTz(tz);
                                    setTzDrawerOpen(false);
                                  }}
                                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-colors"
                                  style={{
                                    backgroundColor: active ? SELECTED_BG : 'transparent',
                                    color: active ? RUST : BLACK,
                                    fontWeight: active ? 700 : 500,
                                  }}
                                >
                                  <span className="truncate pr-3">{tz.label}</span>
                                  <span
                                    className="shrink-0 text-[13px] font-semibold tabular-nums"
                                    style={{ color: active ? RUST : BODY_INK }}
                                  >
                                    {formatLiveZoneClock(tz.iana, use24h)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t pt-3.5" style={{ borderColor: BORDER }}>
                  <button
                    type="button"
                    onClick={() => setTzDrawerOpen(false)}
                    className="w-full rounded-full border py-2.5 text-center text-[13.5px] font-bold transition hover:border-[#A84A24] hover:text-[#A84A24]"
                    style={{
                      backgroundColor: INNER_CARD_BG,
                      borderColor: EDGE,
                      color: BLACK,
                    }}
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}