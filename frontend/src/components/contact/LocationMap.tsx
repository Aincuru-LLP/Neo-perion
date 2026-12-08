import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  Copy,
  DollarSign,
  Flag,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';

/* Warm Parchment, Crisp Black & Signature Rust Orange Palette */
const CARD_SURFACE = '#EFE6D6';
const HEADER_BG = '#E6DAC6';
const INNER_CARD_BG = '#F7F1E5';
const BORDER = '#D6C7B2';
const BLACK = '#1E1812';
const BODY_INK = '#574A3C';
const RUST = '#A84A24';

export function LocationMap({ formHref = '#contact-form' }: { formHref?: string }) {
  const reduce = !!useReducedMotion();
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="w-full space-y-5">
      {/* ── HEADQUARTERS CARD ── */}
      <motion.div
        whileHover={reduce ? undefined : { y: -2 }}
        transition={{ duration: 0.2 }}
        className="relative overflow-hidden rounded-[24px] border p-6"
        style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
      >
        <span
          aria-hidden
          className="absolute left-0 right-0 top-0 h-[3.5px]"
          style={{ backgroundColor: RUST }}
        />

        <div className="flex items-start gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#F7F1E5]"
            style={{ backgroundColor: RUST }}
          >
            <Building2 size={22} />
          </span>

          <div className="min-w-0 flex-1">
            <span
              className="block text-[10.5px] font-bold uppercase tracking-[0.09em]"
              style={{ color: RUST }}
            >
              HEADQUARTERS
            </span>
            <h3 className="mt-0.5 text-[1.15rem] font-bold" style={{ color: BLACK }}>
              Chennai, India
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-[14px] font-medium" style={{ color: BODY_INK }}>
              <MapPin size={14} style={{ color: RUST }} />
              Tamil Nadu, India · IST (UTC+5:30)
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── DIRECT MAIL CARD ── */}
      <motion.div
        whileHover={reduce ? undefined : { y: -2 }}
        transition={{ duration: 0.2 }}
        className="relative flex items-center justify-between gap-4 overflow-hidden rounded-[24px] border p-6"
        style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
      >
        <span
          aria-hidden
          className="absolute left-0 right-0 top-0 h-[3.5px]"
          style={{ backgroundColor: RUST }}
        />

        <div className="flex min-w-0 items-center gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#F7F1E5]"
            style={{ backgroundColor: RUST }}
          >
            <Mail size={21} />
          </span>

          <div className="min-w-0">
            <span
              className="block text-[10.5px] font-bold uppercase tracking-[0.09em]"
              style={{ color: RUST }}
            >
              DIRECT MAIL
            </span>
            <h3 className="mt-0.5 text-[1.1rem] font-bold" style={{ color: BLACK }}>
              Email
            </h3>
            <a
              href="mailto:hello@aincuru.com"
              className="mt-0.5 block truncate text-[15px] font-medium transition hover:text-[#A84A24]"
              style={{ color: BODY_INK }}
            >
              hello@aincuru.com
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleCopy('hello@aincuru.com', 'email')}
          aria-label="Copy email address"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition hover:border-[#A84A24]"
          style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER, color: BODY_INK }}
        >
          {copiedKey === 'email' ? (
            <Check size={16} style={{ color: RUST }} />
          ) : (
            <Copy size={16} />
          )}
        </button>
      </motion.div>

      {/* ── VOICE / WHATSAPP CARD ── */}
      <motion.div
        whileHover={reduce ? undefined : { y: -2 }}
        transition={{ duration: 0.2 }}
        className="relative flex items-center justify-between gap-4 overflow-hidden rounded-[24px] border p-6"
        style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
      >
        <span
          aria-hidden
          className="absolute left-0 right-0 top-0 h-[3.5px]"
          style={{ backgroundColor: RUST }}
        />

        <div className="flex min-w-0 items-center gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#F7F1E5]"
            style={{ backgroundColor: RUST }}
          >
            <Phone size={21} />
          </span>

          <div className="min-w-0">
            <span
              className="block text-[10.5px] font-bold uppercase tracking-[0.09em]"
              style={{ color: RUST }}
            >
              VOICE / WHATSAPP
            </span>
            <h3 className="mt-0.5 text-[1.1rem] font-bold" style={{ color: BLACK }}>
              Phone
            </h3>
            <a
              href="tel:+917810005472"
              className="mt-0.5 block truncate text-[15px] font-medium transition hover:text-[#A84A24]"
              style={{ color: BODY_INK }}
            >
              +91 78100 05472
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleCopy('+91 78100 05472', 'phone')}
          aria-label="Copy phone number"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition hover:border-[#A84A24]"
          style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER, color: BODY_INK }}
        >
          {copiedKey === 'phone' ? (
            <Check size={16} style={{ color: RUST }} />
          ) : (
            <Copy size={16} />
          )}
        </button>
      </motion.div>

      {/* ── GLOBAL TIMEZONES STRIP ── */}
      <div className="flex items-center gap-2.5 px-1 py-1 text-[14px] font-medium" style={{ color: BODY_INK }}>
        <Globe size={16} className="shrink-0" style={{ color: RUST }} />
        <span>We work with clients globally across all time zones.</span>
      </div>

      {/* ── INTERNATIONAL PARTNERSHIP / FOR US CLIENTS CARD ── */}
      <div
        className="relative overflow-hidden rounded-[24px] border"
        style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
      >
        <span
          aria-hidden
          className="absolute left-0 right-0 top-0 h-[3.5px]"
          style={{ backgroundColor: RUST }}
        />

        {/* Card Header */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5"
          style={{ backgroundColor: HEADER_BG, borderColor: BORDER }}
        >
          <div className="flex items-center gap-4">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#F7F1E5]"
              style={{ backgroundColor: RUST }}
            >
              <Flag size={21} />
            </span>
            <div>
              <span
                className="block text-[10.5px] font-bold uppercase tracking-[0.09em]"
                style={{ color: RUST }}
              >
                INTERNATIONAL PARTNERSHIP
              </span>
              <h3 className="mt-0.5 text-[1.25rem] font-bold tracking-tight" style={{ color: BLACK }}>
                For US clients
              </h3>
            </div>
          </div>

          <p className="text-[14px] font-medium" style={{ color: BODY_INK }}>
            Set up to work smoothly with US teams.
          </p>
        </div>

        {/* 3 Feature Rows */}
        <div className="space-y-3 p-6">
          {[
            {
              title: 'NDA',
              desc: 'Signed before we talk details',
              Icon: ShieldCheck,
            },
            {
              title: 'USD invoicing',
              desc: 'Billed in USD with clear milestones',
              Icon: DollarSign,
            },
            {
              title: 'Daily ET overlap',
              desc: 'Standups and async updates in Eastern Time',
              Icon: Clock,
            },
          ].map(({ title, desc, Icon }) => (
            <div
              key={title}
              className="relative flex items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4"
              style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER }}
            >
              <span
                aria-hidden
                className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full"
                style={{ backgroundColor: RUST }}
              />
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: RUST }}
              >
                <Icon size={18} />
              </span>
              <div>
                <h4 className="text-[15px] font-bold" style={{ color: BLACK }}>
                  {title}
                </h4>
                <p className="mt-0.5 text-[13.5px] font-medium" style={{ color: BODY_INK }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}

          {/* CTA Button */}
          <div className="pt-2">
            <a
              href={formHref}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14.5px] font-semibold text-[#F7F1E5] shadow-sm transition hover:brightness-110"
              style={{ backgroundColor: RUST }}
            >
              Start a US Project Inquiry
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}