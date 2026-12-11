import React from 'react';
import { CalendarCheck, MessageSquareText } from 'lucide-react';

/* The divider between "Send a message" and "Book a call".
   Vertical on large screens, horizontal on mobile. The two icons point to the
   two choices: message on the form side, call on the booking side. */

const RUST = '#A9471F';
const LINE = '#c9b392';
const BORDER = '#e2d2b6';
const TILE = '#f3e6cb';
const SURFACE = '#fbf6ec';

const fadeIn =
  'flex-1 bg-gradient-to-r from-transparent to-[#c9b392] lg:bg-gradient-to-b h-px lg:h-auto lg:w-px';
const fadeOut =
  'flex-1 bg-gradient-to-r from-[#c9b392] to-transparent lg:bg-gradient-to-b h-px lg:h-auto lg:w-px';
const stub = 'h-px w-6 lg:h-6 lg:w-px';

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
      style={{ borderColor: BORDER, backgroundColor: TILE, color: RUST }}
    >
      {children}
    </span>
  );
}

export function OrDivider() {
  return (
    <div aria-hidden className="flex items-center justify-center self-stretch py-2 lg:flex-col lg:py-0">
      <span className={fadeIn} />
      <span className="flex items-center gap-0 lg:flex-col">
        <IconTile><MessageSquareText size={17} /></IconTile>
        <span className={stub} style={{ backgroundColor: LINE }} />
        <span
          className="flex h-12 w-12 items-center justify-center rounded-full border text-[13px] font-semibold"
          style={{
            borderColor: LINE,
            backgroundColor: SURFACE,
            color: RUST,
            boxShadow: '0 0 0 6px rgba(169,71,31,0.07), 0 10px 22px -12px rgba(91,58,31,0.55)',
          }}
        >
          or
        </span>
        <span className={stub} style={{ backgroundColor: LINE }} />
        <IconTile><CalendarCheck size={17} /></IconTile>
      </span>
      <span className={fadeOut} />
    </div>
  );
}