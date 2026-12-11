import { useId, useRef } from 'react';
import { useInView } from 'motion/react';

/** A decorative flight that plays once when its workspace comes into view. */
export function PaperLaunch({ className }: { className: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.65 });
  const trailClip = useId();
  return (
    <svg ref={ref} viewBox="0 0 180 100" aria-hidden="true" focusable="false"
      className={`ws-launch ${className}`} data-launched={visible}>
      <defs>
        <clipPath id={trailClip}><rect className="ws-trail-reveal" width="180" height="100" /></clipPath>
      </defs>
      <path d="M12 83 Q86 96 146 28" fill="none" stroke="currentColor" strokeWidth="2.5"
        strokeDasharray="1 7" strokeLinecap="round" clipPath={`url(#${trailClip})`} />
      <g transform="translate(146 28)" className="ws-plane">
        <path d="M-17 -6 14 -12 2 15 -3 4Z" fill="#F7EFDB" stroke="#874525" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m-3 4 17-16L0 7Z" fill="#C17A55" />
      </g>
      <g className="ws-launch-rays" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="m146 9 1-5m13 10 5-4m-1 17 6 1" />
      </g>
    </svg>
  );
}
