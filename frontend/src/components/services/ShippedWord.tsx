import { useId, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);

export function ShippedWord() {
  const slot = useRef<HTMLSpanElement>(null);
  const lettering = useRef<HTMLSpanElement>(null);
  const plane = useRef<SVGGElement>(null);
  const dots = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const id = useId().replace(/:/g, '');

  useLayoutEffect(() => {
    const anchor = slot.current!;
    const section = anchor.closest('section')!;
    const word = lettering.current!;
    const rocket = plane.current!;
    const trail = dots.current!;
    const brush = reveal.current!;
    const launchWord = section.querySelector<HTMLElement>('[data-rocket-anchor]');
    if (!launchWord) return;
    const canvas = trail.ownerSVGElement!;
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      let visible = false;
      let disposed = false;
      let flight: gsap.core.Timeline;
      let dimensions = '';
      const syncPlayback = () => {
        flight?.paused(!visible || document.hidden);
      };
      const measure = () => {
        if (disposed) return;
        const box = anchor.getBoundingClientRect();
        const bounds = section.getBoundingClientRect();
        const label = launchWord.getBoundingClientRect();
        const em = parseFloat(getComputedStyle(anchor).fontSize);
        // Leave a word space before the rocket's tail and lower its centre slightly.
        const launchX = label.right + (.22 + .43) * em;
        const launchY = label.top + label.height / 2 + .1 * em;
        canvas.style.left = (launchX - box.left) + 'px';
        canvas.style.top = (launchY - box.top) + 'px';
        const right = bounds.right - launchX;
        const top = launchY - bounds.top;
        const size = [right, top, box.width, box.height].join(',');
        if (dimensions === size) return;
        dimensions = size;
        const w = Math.min(right * 0.52, 142);
        const h = Math.min(top * 0.82, 124);
        // Coordinates are relative to the launch point beside “to”.
        const path = [
          'M 0 0',
          `C ${w * .26} 0 ${w * .82} ${-h * .21} ${w * .94} ${-h * .52}`,
          `C ${w * 1.08} ${-h * .96} ${w * .46} ${-h * 1.04} ${w * .43} ${-h * .69}`,
          `C ${w * .39} ${-h * .31} ${w * .87} ${-h * .35} ${w * 1.22} ${-h * .56}`,
          `C ${w * 1.66} ${-h * .82} ${right * .8} ${-top * .94} ${right + 55} ${-top - 35}`,
        ].join(' ');

        flight?.kill();
        trail.setAttribute('d', path);
        brush.setAttribute('d', path);
        const length = brush.getTotalLength();
        brush.setAttribute('stroke-dasharray', String(length));
        gsap.set(word, { yPercent: 0, opacity: 1 });
        gsap.set([rocket, trail], { opacity: 0 });
        gsap.set(brush, { attr: { 'stroke-dashoffset': length } });
        const travel = { duration: 2.25, ease: 'power1.in' };
        flight = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1 });
        flight.to(word, { yPercent: -112, opacity: 0, duration: .46, ease: 'power2.in' }, 2)
          .set(trail, { opacity: .65 })
          .addLabel('launch')
          .to(rocket, { opacity: 1, duration: .18 }, 'launch')
          .to(rocket, { ...travel, motionPath: { path, autoRotate: true } }, 'launch')
          .to(brush, { ...travel, attr: { 'stroke-dashoffset': 0 } }, 'launch')
          .set(rocket, { opacity: 0 })
          .to(trail, { opacity: 0, duration: .65 })
          .fromTo(word, { yPercent: 112, opacity: 0 }, {
            yPercent: 0, opacity: 1, duration: .55, ease: 'power2.out', immediateRender: false,
          }, '<0.18');
        syncPlayback();
      };
      measure();
      const viewport = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio > 0;
        syncPlayback();
      }, { threshold: [0, 0.001] });
      viewport.observe(section);
      const resize = new ResizeObserver(measure);
      resize.observe(section);
      resize.observe(anchor);
      document.fonts.ready.then(measure);
      document.addEventListener('visibilitychange', syncPlayback);
      return () => {
        disposed = true;
        flight?.kill();
        viewport.disconnect();
        resize.disconnect();
        document.removeEventListener('visibilitychange', syncPlayback);
        gsap.set(word, { clearProps: 'transform,opacity' });
        gsap.set([rocket, trail], { opacity: 0 });
      };
    });
    return () => media.revert();
  }, []);

  return (
    <span ref={slot} className="relative inline-block whitespace-nowrap">
      {/* The in-flow copy fixes both the original width and the text baseline. */}
      <span className="invisible" aria-hidden="true">shipped</span>
      <span className="absolute -inset-x-[0.08em] -inset-y-[0.16em] overflow-hidden px-[0.08em] py-[0.16em]">
        <span ref={lettering} className="block">shipped</span>
      </span>
      <svg aria-hidden="true" focusable="false" width="1" height="1" className="pointer-events-none absolute left-1/2 top-1/2 z-10 overflow-visible">
        <defs>
          <linearGradient id={id + '-paper'} x2=".35" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#fff9e9" /><stop offset=".56" stopColor="#efd8b6" /><stop offset="1" stopColor="#c49978" />
          </linearGradient>
          <linearGradient id={id + '-clay'} x2=".75" y2="1">
            <stop stopColor="#e19a68" /><stop offset=".55" stopColor="#b65b37" /><stop offset="1" stopColor="#87412b" />
          </linearGradient>
          <mask id={id + '-trail'} maskUnits="userSpaceOnUse" x="-100%" y="-10000" width="10000" height="20000">
            <path ref={reveal} fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" />
          </mask>
        </defs>
        <path ref={dots} opacity="0" fill="none" stroke="#a4684b" strokeWidth="1.8" strokeDasharray=".65 7" strokeLinecap="round" mask={`url(#${id}-trail)`} />
        <g ref={plane} opacity="0">
          <svg x="-.43em" y="-.26em" width=".86em" height=".52em" viewBox="-32 -19 64 38" overflow="visible">
            <g style={{ filter: 'drop-shadow(0 2px 1.6px rgba(82, 46, 25, .22))' }} strokeLinejoin="round">
              <path d="M-28-15 29-3-15 4Z" fill={`url(#${id}-paper)`} stroke="#bf9678" strokeWidth=".65" />
              <path d="M-15 4 29-3-11 15Z" fill="#965537" />
              <path d="M-11 15 29-3-6 7Z" fill="#d4a079" />
              <path d="M-6 7 29-3-20 18Z" fill={`url(#${id}-clay)`} />
              <path d="M-24-12 29-3-6 7" fill="none" stroke="#ffedcf" strokeWidth=".85" />
            </g>
          </svg>
        </g>
      </svg>
    </span>
  );
}
