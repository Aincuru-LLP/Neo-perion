import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Clock, Rocket, Sparkles, Star } from 'lucide-react';

interface ContactHeroProps {
  theme?: 'light' | 'dark';
}

/* Warm Parchment, Crisp Black & Signature Rust Orange Palette (Matched to Services / Operating Model) */
const CARD_BG = '#EFE6D6';
const CARD_ACTIVE_BG = '#EAE0CE';
const HEADER_BG = '#E4D8C4';
const ICON_BOX_BG = '#F7F1E5';
const BORDER = '#D8CBB6';
const BLACK = '#1E1812';
const BODY_INK = '#574A3C';
const RUST = '#A84A24';
const NEON_AMBER = '#D96B27';

function AnimatedStatNumber({
  target,
  prefix = '',
  suffix = '',
  reduce,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  reduce: boolean;
}) {
  const [val, setVal] = useState(reduce ? target : 0);

  useEffect(() => {
    if (reduce) {
      setVal(target);
      return;
    }
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setVal(Math.round(eased * target));
      if (frame >= totalFrames) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [target, reduce]);

  return (
    <span>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export function ContactHero({ theme = 'dark' }: ContactHeroProps) {
  const isLight = theme === 'light';
  const reduce = !!useReducedMotion();
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        setIstTime(
          now.toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })
        );
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  if (isLight) {
    return (
      <section className="relative overflow-hidden parchment-surface pt-32 pb-16 border-b border-manuscript-parchmentDeep">
        {/* Engineering grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(30,24,18,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(30,24,18,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10 text-center">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mb-4 pl-[0.34em] font-manuscriptBody text-[21px] font-black uppercase tracking-[0.34em] sm:text-[24px]"
            style={{ color: RUST }}
          >
            Let's talk
          </motion.p>

          {/* Rust Orange Ornament Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.32 }}
            className="mb-9 flex items-center justify-center gap-3"
          >
            <div
              className="h-[1.5px] w-16 rounded-full sm:w-24"
              style={{ background: `linear-gradient(to right, transparent, ${RUST})` }}
            />
            <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: RUST }} />
            <span className="relative flex h-3 w-3 items-center justify-center">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping"
                style={{ backgroundColor: RUST }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: RUST }} />
            </span>
            <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: RUST }} />
            <div
              className="h-[1.5px] w-16 rounded-full sm:w-24"
              style={{ background: `linear-gradient(to left, transparent, ${RUST})` }}
            />
          </motion.div>

          {/* Main Heading */}
          <div className="overflow-hidden pb-1">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.82, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="heading-manuscript text-[clamp(2.4rem,6vw,5rem)] leading-[1.08]"
              style={{ color: BLACK }}
            >
              Let's build something
            </motion.h1>
          </div>
          <div className="overflow-hidden pb-2 mb-8">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.82, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="heading-manuscript--italic text-[clamp(2.4rem,6vw,5rem)] leading-[1.08]"
              style={{ color: BLACK }}
            >
              extraordinary.
            </motion.h1>
          </div>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mx-auto max-w-xl font-manuscriptBody text-[17px] font-medium leading-relaxed"
            style={{ color: BODY_INK }}
          >
            Whether you need a full product team or an AI automation strategy, we're ready to help.
            Send a message or book a call directly.
          </motion.p>

          {/* Live Availability Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border px-4 py-1.5 text-[13px] font-medium"
            style={{ backgroundColor: CARD_BG, borderColor: BORDER, color: BLACK }}
          >
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-600/60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
              </span>
              Our team is taking new projects
            </span>
            {istTime && (
              <>
                <span className="h-3.5 w-px" style={{ backgroundColor: BORDER }} />
                <span className="text-[12px] font-semibold" style={{ color: RUST }}>
                  India Studio · {istTime}
                </span>
              </>
            )}
          </motion.div>

          {/* ── 3-CARD METRICS SHOWCASE (Warm Parchment Cards matching Reference Screenshot) ── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mx-auto mt-10 grid w-full gap-5 md:grid-cols-3 text-left"
          >
            {/* CARD 1: RESPONSE SLA */}
            <motion.div
              onMouseEnter={() => setActiveCard(0)}
              onMouseLeave={() => setActiveCard(null)}
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border px-5 py-4 transition-all"
              style={{
                backgroundColor: activeCard === 0 ? CARD_ACTIVE_BG : CARD_BG,
                borderColor: activeCard === 0 ? RUST : BORDER,
              }}
            >
              {/* Left Rust Accent Bar (like "01 Secure by design" in reference) */}
              <span
                aria-hidden
                className="absolute bottom-4 left-0 top-4 w-[3px] rounded-r-full transition-opacity"
                style={{ backgroundColor: RUST, opacity: activeCard === 0 ? 1 : 0.75 }}
              />

              <div className="flex items-start justify-between gap-3 pl-1.5">
                <div className="flex items-baseline gap-3">
                  <span
                    className="heading-manuscript text-[2rem] font-bold leading-none tracking-tight sm:text-[2.25rem]"
                    style={{ color: BLACK }}
                  >
                    <AnimatedStatNumber target={24} prefix="< " suffix="h" reduce={reduce} />
                  </span>
                  <div>
                    <span
                      className="block text-[10px] font-bold uppercase tracking-[0.09em]"
                      style={{ color: RUST }}
                    >
                      01 / RESPONSE SLA
                    </span>
                    <span className="block text-[14px] font-bold leading-tight" style={{ color: BLACK }}>
                      Architect Reply Time
                    </span>
                  </div>
                </div>

                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors"
                  style={{
                    backgroundColor: activeCard === 0 ? RUST : ICON_BOX_BG,
                    borderColor: activeCard === 0 ? RUST : BORDER,
                    color: activeCard === 0 ? '#F7F1E5' : RUST,
                  }}
                >
                  <Clock size={15} />
                </span>
              </div>

              <div className="mt-3.5 border-t pt-2.5 pl-1.5" style={{ borderColor: BORDER }}>
                <div className="flex items-center justify-between text-[11.5px] font-semibold">
                  <span style={{ color: BODY_INK }}>Direct architect review · avg ~2.5 hrs</span>
                  <span style={{ color: RUST }}>Fast</span>
                </div>
                <div
                  className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: HEADER_BG }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '88%' }}
                    transition={{ duration: 1, delay: 1.1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: RUST }}
                  />
                </div>
              </div>
            </motion.div>

            {/* CARD 2: PROJECTS SHIPPED */}
            <motion.div
              onMouseEnter={() => setActiveCard(1)}
              onMouseLeave={() => setActiveCard(null)}
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border px-5 py-4 transition-all"
              style={{
                backgroundColor: activeCard === 1 ? CARD_ACTIVE_BG : CARD_BG,
                borderColor: activeCard === 1 ? RUST : BORDER,
              }}
            >
              <span
                aria-hidden
                className="absolute bottom-4 left-0 top-4 w-[3px] rounded-r-full transition-opacity"
                style={{ backgroundColor: RUST, opacity: activeCard === 1 ? 1 : 0.75 }}
              />

              <div className="flex items-start justify-between gap-3 pl-1.5">
                <div className="flex items-baseline gap-3">
                  <span
                    className="heading-manuscript text-[2rem] font-bold leading-none tracking-tight sm:text-[2.25rem]"
                    style={{ color: BLACK }}
                  >
                    <AnimatedStatNumber target={10} suffix="+" reduce={reduce} />
                  </span>
                  <div>
                    <span
                      className="block text-[10px] font-bold uppercase tracking-[0.09em]"
                      style={{ color: RUST }}
                    >
                      02 / PRODUCTION TRACK
                    </span>
                    <span className="block text-[14px] font-bold leading-tight" style={{ color: BLACK }}>
                      Projects Shipped
                    </span>
                  </div>
                </div>

                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors"
                  style={{
                    backgroundColor: activeCard === 1 ? RUST : ICON_BOX_BG,
                    borderColor: activeCard === 1 ? RUST : BORDER,
                    color: activeCard === 1 ? '#F7F1E5' : RUST,
                  }}
                >
                  <Rocket size={15} />
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t pt-2.5 pl-1.5" style={{ borderColor: BORDER }}>
                {['AI Agents', 'SaaS', 'Web & Mobile'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border px-2 py-0.5 text-[11px] font-semibold"
                    style={{ backgroundColor: ICON_BOX_BG, borderColor: BORDER, color: RUST }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CARD 3: CLIENT SATISFACTION */}
            <motion.div
              onMouseEnter={() => setActiveCard(2)}
              onMouseLeave={() => setActiveCard(null)}
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border px-5 py-4 transition-all"
              style={{
                backgroundColor: activeCard === 2 ? CARD_ACTIVE_BG : CARD_BG,
                borderColor: activeCard === 2 ? RUST : BORDER,
              }}
            >
              <span
                aria-hidden
                className="absolute bottom-4 left-0 top-4 w-[3px] rounded-r-full transition-opacity"
                style={{ backgroundColor: RUST, opacity: activeCard === 2 ? 1 : 0.75 }}
              />

              <div className="flex items-start justify-between gap-3 pl-1.5">
                <div className="flex items-baseline gap-3">
                  <span
                    className="heading-manuscript text-[2rem] font-bold leading-none tracking-tight sm:text-[2.25rem]"
                    style={{ color: BLACK }}
                  >
                    <AnimatedStatNumber target={98} suffix="%" reduce={reduce} />
                  </span>
                  <div>
                    <span
                      className="block text-[10px] font-bold uppercase tracking-[0.09em]"
                      style={{ color: RUST }}
                    >
                      03 / CLIENT TRUST
                    </span>
                    <span className="block text-[14px] font-bold leading-tight" style={{ color: BLACK }}>
                      Client Satisfaction
                    </span>
                  </div>
                </div>

                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors"
                  style={{
                    backgroundColor: activeCard === 2 ? RUST : ICON_BOX_BG,
                    borderColor: activeCard === 2 ? RUST : BORDER,
                    color: activeCard === 2 ? '#F7F1E5' : RUST,
                  }}
                >
                  <Sparkles size={15} />
                </span>
              </div>

              <div
                className="mt-3.5 flex items-center justify-between border-t pt-2.5 pl-1.5"
                style={{ borderColor: BORDER }}
              >
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={12} fill={NEON_AMBER} style={{ color: NEON_AMBER }} />
                  ))}
                </div>
                <span
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold"
                  style={{ color: RUST }}
                >
                  <CheckCircle2 size={12} style={{ color: RUST }} /> Verified delivery
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    );
  }

  return null;
}