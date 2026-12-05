import { useRef, type ReactNode } from 'react';
import { useInView } from 'motion/react';
import type { WebCategory } from '@/data/servicesData';
import './categoryMotion.css';

// Each miniature has a fixed context and one moving part, in a shared 80 × 50 workspace.
const scenes: Record<string, [ReactNode, ReactNode]> = {
  'folding-sitemap': [
    <><rect x="32" y="5" width="16" height="10" rx="3" /><path d="M40 15v9M18 33v-9h44v9" /></>,
    <><rect x="9" y="33" width="18" height="10" rx="3" /><rect x="53" y="33" width="18" height="10" rx="3" /></>,
  ],
  'wireframe-layers': [
    <rect x="14" y="12" width="43" height="30" rx="4" />,
    <><rect x="24" y="6" width="43" height="30" rx="4" /><path d="M30 14h30M30 21h11v9H30zM47 22h11" /></>,
  ],
  'browser-window': [
    <><rect x="9" y="6" width="62" height="38" rx="5" /><path d="M10 16h60" /></>,
    <><rect x="16" y="22" width="17" height="15" rx="2" /><path d="M40 24h23m-23 7h15" /></>,
  ],
  'orbiting-parcel': [
    <path d="M6 33h18M12 26h10M15 40h54" />,
    <><path d="m31 19 15-7 16 7v15l-16 7-15-7z" /><path d="m31 19 15 7 16-7M46 26v15" /></>,
  ],
  'content-blocks': [
    <><rect x="15" y="5" width="50" height="40" rx="4" /><path d="M23 14h26m-26 7h34" /></>,
    <rect x="22" y="27" width="36" height="10" rx="2" />,
  ],
  'dashboard-panels': [
    <><rect x="8" y="7" width="64" height="36" rx="4" /><path d="M25 8v34" /></>,
    <><rect x="31" y="14" width="13" height="22" rx="2" /><path d="M50 15h15v8H50zM50 30h15" /></>,
  ],
  'particle-orb': [
    <path d="M13 8h51v28H32l-11 8v-8h-8z" />,
    <><circle cx="27" cy="22" r="2" /><circle cx="39" cy="22" r="2" /><circle cx="51" cy="22" r="2" /></>,
  ],
  'connected-nodes': [
    <path d="M6 27h15v-8h14v16H21v-8m14-5h6m-6 9h6" />,
    <path d="M74 27H59v-8H45v16h14v-8" />,
  ],
  'lens-over-results': [
    <path d="M10 13h41M10 23h32M10 33h38" />,
    <><circle cx="45" cy="24" r="11" fill="none" /><path d="m53 32 10 10" /></>,
  ],
  'rising-bars': [
    <path d="M10 8v33h60" />,
    <path d="M19 40V29h9v11zm16 0V21h9v19zm16 0V11h9v29z" />,
  ],
  'speed-dial': [
    <><path d="M13 38a27 27 0 0 1 54 0M19 27l4 2m17-17v5m20 10-4 2" /><circle cx="40" cy="37" r="3" /></>,
    <path d="m40 37 16-15" />,
  ],
  'moving-focus-ring': [
    <><rect x="19" y="9" width="42" height="11" rx="3" /><rect x="19" y="29" width="42" height="11" rx="3" /></>,
    <rect x="15" y="25" width="50" height="19" rx="5" fill="none" />,
  ],
  'shield-rings': [
    <path d="m40 5 20 8v12q-1 12-20 20-19-8-20-20V13z" />,
    <path d="m30 24 7 7 14-15" pathLength="1" fill="none" />,
  ],
  'server-pipeline': [
    <><rect x="34" y="6" width="33" height="15" rx="4" /><rect x="34" y="28" width="33" height="15" rx="4" /><path d="M14 13v23h20" /></>,
    <circle cx="41" cy="36" r="3" />,
  ],
  gears: [
    <path d="M13 39h54M21 44h38" />,
    <><path d="m37 5 6 0 1 4 4 2 4-2 4 5-3 4v4l3 3-3 5-5-1-4 2-1 4h-6l-1-4-4-2-4 1-3-5 3-3v-4l-3-4 4-5 4 2 3-2z" /><circle cx="40" cy="20" r="5" /></>,
  ],
  'flipping-screen': [
    <rect x="10" y="12" width="45" height="30" rx="4" />,
    <><rect x="24" y="6" width="46" height="30" rx="4" /><path d="M30 14h33m-33 8h19" /></>,
  ],
  'code-layers': [
    <><rect x="8" y="7" width="64" height="36" rx="4" /><path d="m29 19-8 6 8 6m13-12 8 6-8 6" /></>,
    <path d="M58 18v15" />,
  ],
};

export function CategoryMotion({ service }: { service: WebCategory }) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.7 });
  const scene = scenes[service.scene];
  if (!scene) return null;
  return <svg ref={ref} aria-hidden="true" focusable="false" viewBox="0 0 80 50"
    className="ws-miniature" data-scene={service.scene} data-visible={visible}>
    <g>{scene[0]}</g><g className="ws-miniature-action">{scene[1]}</g>
  </svg>;
}
