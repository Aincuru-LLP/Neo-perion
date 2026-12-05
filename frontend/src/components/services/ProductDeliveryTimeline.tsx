import { Check, ChevronDown } from 'lucide-react';
import type { ServiceData } from '@/data/servicesData';
import { useEffect, useId, useRef } from 'react';
import './ProductDeliveryTimeline.css';

const illustrations = {
  Discover: <><circle cx="35" cy="32" r="17" fill="#ae704c"/><circle cx="35" cy="31" r="12" fill="#f9eada"/><path d="m47 44 17 17" stroke="#87523a" strokeWidth="9" strokeLinecap="round"/><path d="M26 32a10 10 0 0 1 9-10" stroke="#fff9f1" strokeWidth="3" fill="none"/></>,
  Design: <><rect x="12" y="17" width="56" height="46" rx="7" fill="#ae7855"/><rect x="18" y="24" width="16" height="32" rx="3" fill="#fff1db"/><rect x="39" y="24" width="22" height="13" rx="3" fill="#efd0a9"/><rect x="39" y="42" width="22" height="14" rx="3" fill="#f8e4c8"/></>,
  Build: <><rect x="9" y="18" width="62" height="42" rx="6" fill="#737a68"/><path d="m30 30-8 9 8 8m20-17 8 9-8 8" fill="none" stroke="#fff0d8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 59h68l-3 6H10z" fill="#a59a84"/></>,
  Launch: <image href="/images/mvp-launch.svg" x="6" y="5" width="68" height="68"/>,
  Scale: <><rect x="11" y="15" width="58" height="49" rx="7" fill="#faf0de"/><path d="M22 51v-6m12 6V39m12 12V33m12 18V28" stroke="#909b83" strokeWidth="6" strokeLinecap="round"/><path d="m19 36 13-9 9 2 17-13m-9 0h9v9" fill="none" stroke="#ad613f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></>,
};

export function ProductDeliveryTimeline({ steps }: { steps: NonNullable<ServiceData['journey']> }) {
  const timeline = useRef<HTMLOListElement>(null);
  const curve = useRef<SVGPathElement>(null);
  const curveId = useId();
  useEffect(() => {
    const list = timeline.current!;
    const rows = Array.from(list.children) as HTMLElement[];
    let frame = 0;
    function shapeCurve() {
      const points = rows.map((row, i) => ({
        x: i % 2 === 0 ? 100 : 0,
        y: row.offsetTop + row.offsetHeight / 2,
      }));
      let path = '';
      points.forEach(({ x, y }, i) => {
        if (i === 0) { path = `M 50 0 C 50 ${y / 2} ${x} ${y / 2} ${x} ${y}`; }
        else {
          const prev = points[i - 1];
          const middle = (prev.y + y) / 2;
          path += ` C ${prev.x} ${middle} ${x} ${middle} ${x} ${y}`;
        }
      });
      const last = points[points.length - 1];
      const height = list.offsetHeight;
      if (last) {
        const middle = (height + last.y) / 2;
        path += ` C ${last.x} ${middle} 50 ${middle} 50 ${height}`;
      }
      curve.current?.ownerSVGElement?.setAttribute('viewBox', `0 0 100 ${height || 1}`);
      curve.current?.setAttribute('d', path);
      schedule();
    }
    function update() {
      frame = 0;
      const bounds = list.getBoundingClientRect();
      const filled = Math.max(0, Math.min(bounds.height, window.innerHeight * 0.72 - bounds.top));
      const reached = rows.map(row => row.offsetTop + row.offsetHeight / 2 <= filled);
      curve.current?.ownerSVGElement?.style.setProperty('--delivery-fill', filled + 'px');
      rows.forEach((row, i) => row.toggleAttribute('data-reached', reached[i]));
      list.setAttribute('data-scroll-ready', '');
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener('scroll', schedule);
      if (entry.isIntersecting) window.addEventListener('scroll', schedule, { passive: true });
      schedule();
    });
    observer.observe(list);
    const resize = new ResizeObserver(shapeCurve);
    resize.observe(list);
    resize.observe(document.body); // Case-study media above the timeline can load after mount.
    window.addEventListener('resize', schedule);
    shapeCurve();
    update();
    return () => {
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [steps]);
  return (
    <section id="product-delivery" className="delivery-timeline" aria-labelledby="delivery-title">
      <div className="delivery-inner">
        <header>
          <p className="delivery-eyebrow">Our process</p>
          <h2 id="delivery-title">How We Build<span>.</span></h2>
          <p>From a simple idea to a product built to scale.</p>
        </header>
        <div className="delivery-track">
          <svg aria-hidden="true" className="delivery-curve" preserveAspectRatio="none" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 8">
            <path id={curveId} ref={curve} vectorEffect="non-scaling-stroke" />
            <use className="delivery-curve-fill" href={'#' + curveId} />
          </svg>
        <ol ref={timeline} className="delivery-list">
          {steps.map((step, index) => (
            <li className="delivery-row" key={step.title}>
              <article className="delivery-card">
                <span className="delivery-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {!!step.benefits?.length && (
                  <details>
                    <summary aria-label={step.title + ' deliverables'}>Deliverables <ChevronDown size={14} aria-hidden="true" /></summary>
                    <ul>{step.benefits.map(item => <li key={item}><Check size={13} aria-hidden="true" />{item}</li>)}</ul>
                  </details>
                )}
              </article>
              <div className="delivery-art" aria-hidden="true">
                <svg viewBox="0 0 80 80">{illustrations[step.title as keyof typeof illustrations]}</svg>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
