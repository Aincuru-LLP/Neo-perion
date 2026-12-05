import { useEffect, useRef, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SEO } from '@/components/SEO';
import { productAreaPath, productCategories, productHub, type ProductCategory } from '@/data/servicesData';
import { ProductLayout, clayImage } from './ProductLayout';
import { StageVisual } from './StageVisual';
import './ProductHub.css';

const stages: { name: ProductCategory['stage']; purpose: string }[] = [
  { name: 'Shape', purpose: 'Define, research and validate the product before development.' },
  { name: 'Build', purpose: 'Transform validated ideas into functional digital products.' },
  { name: 'Engineer', purpose: 'Establish secure, reliable and scalable technical foundations.' },
  { name: 'Launch & Grow', purpose: 'Release, maintain, improve and modernise the product.' },
];

function PaperRocket() {
  return <svg className="product-rocket-icon" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M34 5 21 34l-4-11-12-5L34 5Z" fill="#f2dfc8" stroke="#a84a28" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="m34 5-17 18M21 34l-1-11" fill="none" stroke="#a84a28" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="m17 23-8 1 5 5-1 6 8-8" fill="#c66c45" stroke="#a84a28" strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>;
}

function RocketFlight({ root, start, title, stageNodes }: {
  root: RefObject<HTMLElement | null>;
  start: RefObject<HTMLSpanElement | null>;
  title: RefObject<HTMLElement | null>;
  stageNodes: RefObject<(HTMLElement | null)[]>;
}) {
  const overlay = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = overlay.current;
    const rootEl = root.current;
    const startEl = start.current;
    const titleEl = title.current;
    if (!svg || !rootEl || !startEl || !titleEl) return;
    const flight = svg.querySelector<SVGPathElement>('.product-flight-path')!;
    const maskPath = svg.querySelector<SVGPathElement>('.product-flight-mask')!;
    const trail = svg.querySelector<SVGPathElement>('.product-flight-trail')!;
    const rocket = svg.querySelector<SVGGElement>('.product-flight-rocket')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let points: { x: number; y: number }[] = [];
    let dotLengths: number[] = [];
    let total = 0;
    let current = 0;
    let direction = 1;
    let previousScroll = window.scrollY;
    let frame = 0;
    let alive = true;

    const rebuild = () => {
      const rootRect = rootEl.getBoundingClientRect();
      const local = (element: Element, x: number, y: number) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.left - rootRect.left + x, y: rect.top - rootRect.top + y };
      };
      const sourceRect = startEl.getBoundingClientRect();
      const source = local(startEl, sourceRect.width / 2, sourceRect.height / 2);
      const titleRect = titleEl.getBoundingClientRect();
      const firstStage = stageNodes.current[0]?.getBoundingClientRect();
      const gutterX = Math.max(8, (firstStage?.left ?? titleRect.left) - rootRect.left + 7);
      const underTitle = local(titleEl, gutterX - (titleRect.left - rootRect.left), titleRect.height + Math.max(24, window.innerWidth < 768 ? 18 : 32));
      const stagePoints = stageNodes.current.slice(0, 4).flatMap((node) => {
        if (!node) return [];
        const rect = node.getBoundingClientRect();
        const stageIndex = stageNodes.current.indexOf(node);
        const gutterWidth = Math.max(8, parseFloat(getComputedStyle(node).paddingLeft) - 12);
        const inset = stageIndex % 2 === 0 ? 5 : Math.min(gutterWidth, 24);
        return [local(node, Math.max(5, gutterX + inset - (rect.left - rootRect.left)), 14)];
      });
      // Four anchors: one directly below the lifecycle title and one for each later stage.
      points = [source, underTitle, ...stagePoints.slice(1)].slice(0, 5);
      if (points.length < 5) return;
      let d = `M ${points[0].x} ${points[0].y}`;
      const tangents = points.map((point, index) => {
        const before = points[Math.max(0, index - 1)];
        const after = points[Math.min(points.length - 1, index + 1)];
        const leftGap = index === 0 ? after.y - point.y : point.y - before.y;
        const rightGap = index === points.length - 1 ? point.y - before.y : after.y - point.y;
        const cap = Math.max(0, Math.min(leftGap, rightGap) / 3);
        const y = Math.min(cap, (after.y - before.y) / (index === 0 || index === points.length - 1 ? 3 : 6));
        return { x: (after.x - before.x) / (index === 0 || index === points.length - 1 ? 3 : 6), y };
      });
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        const c1x = a.x + tangents[i].x;
        const c1y = a.y + tangents[i].y;
        const c2x = b.x - tangents[i + 1].x;
        const c2y = b.y - tangents[i + 1].y;
        // Monotone control-point y values keep every segment moving down through its exact anchor.
        d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${b.x} ${b.y}`;
      }
      flight.setAttribute('d', d);
      maskPath.setAttribute('d', d);
      trail.setAttribute('d', d);
      svg.querySelectorAll<SVGCircleElement>('.product-flight-dot').forEach((dot, index) => {
        dot.setAttribute('cx', String(points[index + 1].x));
        dot.setAttribute('cy', String(points[index + 1].y));
      });
      total = flight.getTotalLength();
      dotLengths = [1, 2, 3, 4].map((index) => {
        let low = 0, high = total;
        const y = points[index].y;
        for (let n = 0; n < 24; n++) {
          const mid = (low + high) / 2;
          if (flight.getPointAtLength(mid).y < y) low = mid; else high = mid;
        }
        return (low + high) / 2;
      });
      svg.setAttribute('viewBox', `0 0 ${Math.max(1, rootEl.clientWidth)} ${Math.max(1, rootEl.scrollHeight)}`);
      svg.setAttribute('height', String(rootEl.scrollHeight));
      maskPath.style.strokeDasharray = `${total} ${total}`;
      maskPath.style.strokeDashoffset = String(total);
      trail.style.strokeDasharray = '2 8';
      trail.style.strokeDashoffset = '0';
      if (reduced.matches) {
        maskPath.style.strokeDashoffset = '0';
        rocket.style.display = 'none';
      } else {
        rocket.style.display = '';
      }
      current = Math.min(current, total);
      updateVisual(current);
    };

    const updateVisual = (length: number) => {
      const reveal = reduced.matches ? total : Math.max(0, Math.min(total, length));
      maskPath.style.strokeDashoffset = String(total - reveal);
      if (reduced.matches) {
        svg.querySelectorAll<SVGCircleElement>('.product-flight-dot').forEach(dot => dot.setAttribute('fill', dot.getAttribute('stroke') ?? 'var(--paper)'));
        return;
      }
      if (!total) return;
      const point = flight.getPointAtLength(reveal);
      const tangent = flight.getPointAtLength(Math.min(total, reveal + 1));
      let angle = Math.atan2(tangent.y - point.y, tangent.x - point.x) * 180 / Math.PI + 90;
      if (direction < 0) angle += 180;
      rocket.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle}) scale(${window.innerWidth < 768 ? .75 : 1})`);
      svg.querySelectorAll<SVGCircleElement>('.product-flight-dot').forEach((dot, index) => {
        const active = reveal >= dotLengths[index];
        dot.classList.toggle('is-active', active);
        dot.setAttribute('fill', active ? dot.getAttribute('stroke') ?? 'var(--paper)' : 'var(--paper)');
      });
    };

    const animate = () => {
      const scroll = window.scrollY;
      direction = scroll >= previousScroll ? 1 : -1;
      previousScroll = scroll;
      const rootTop = rootEl.getBoundingClientRect().top + window.scrollY;
      const startY = points[0]?.y ?? 0;
      const sourceDocY = rootTop + startY;
      const centerY = window.innerHeight * .55;
      const transitionDistance = Math.max(0, centerY - sourceDocY);
      const desiredDocY = scroll <= transitionDistance
        ? sourceDocY + scroll * 2 - rootTop
        : scroll + centerY - rootTop;
      let low = 0, high = total;
      for (let n = 0; n < 22; n++) {
        const mid = (low + high) / 2;
        if (flight.getPointAtLength(mid).y < desiredDocY) low = mid; else high = mid;
      }
      const targetLength = Math.max(0, Math.min(total, (low + high) / 2));
      current += (targetLength - current) * .4;
      if (Math.abs(targetLength - current) < .35) current = targetLength;
      updateVisual(current);
      if (Math.abs(targetLength - current) >= .35) frame = requestAnimationFrame(animate);
      else frame = 0;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(animate); };
    const onResize = () => { if (alive) { rebuild(); onScroll(); } };
    rebuild();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(onResize);
    const images = Array.from(rootEl.querySelectorAll('img'));
    images.forEach(image => image.addEventListener('load', onResize));
    reduced.addEventListener('change', onResize);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      images.forEach(image => image.removeEventListener('load', onResize));
      reduced.removeEventListener('change', onResize);
    };
  }, [root, start, title, stageNodes]);

  return <svg ref={overlay} className="product-flight-overlay" aria-hidden="true" preserveAspectRatio="none">
    <defs><mask id="product-flight-reveal"><path className="product-flight-mask" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/></mask></defs>
    <path className="product-flight-path" fill="none" stroke="none"/>
    <path className="product-flight-trail" fill="none" stroke="#a84a28" strokeWidth="2" strokeLinecap="round" mask="url(#product-flight-reveal)"/>
    <g className="product-flight-dots">
      {['#a84a28', '#53663d', '#395f70', '#80435b'].map((color, index) => <circle key={index} className="product-flight-dot" r="5" fill="var(--paper)" stroke={color} strokeWidth="2"/>) }
    </g>
    <g className="product-flight-rocket"><path d="M0-16 7 8 0 5-7 8 0-16Z" fill="#c96c45" stroke="#8e3d24" strokeWidth="1"/><path d="m0-10 0 14M0-3 6 7M0-3-6 7" fill="none" stroke="#f0c19b" strokeWidth="1"/></g>
  </svg>;
}

function HubHero({ start }: { start: RefObject<HTMLSpanElement | null> }) {
  const reduced = useReducedMotion();
  return <section className="strategy-wrap strategy-hero product-hub-hero">
    <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
      <p className="strategy-label">{productHub.eyebrow}<span ref={start} className="product-rocket-placeholder"><PaperRocket/></span></p>
      <h1>{productHub.headline}</h1>
      <p className="strategy-lede">{productHub.subtext}</p>
      <Link className="strategy-button" to="/contact">{productHub.cta}<ArrowUpRight size={18} aria-hidden/></Link>
    </motion.div>
    <div className="product-art studio-art">
      <img src={clayImage('studio')} alt="Clay product team arranging wireframes around a shared product screen."/>
      <StageVisual stage="Hub"/>
    </div>
  </section>;
}

function StageTimeline({ title, stageNodes }: { title: RefObject<HTMLHeadingElement | null>; stageNodes: RefObject<(HTMLElement | null)[]> }) {
  const reduced = useReducedMotion();
  return <section className="strategy-wrap product-lifecycle">
    <h2 ref={title}>Product Development Lifecycle</h2>
    <div className="product-stages">
      {stages.map(({ name, purpose }, index) => <section ref={node => { stageNodes.current[index] = node; }} className="product-stage" key={name} data-stage={name}>
        <header className="product-stage-label">
          <p className="strategy-label">Stage {String(index + 1).padStart(2, '0')}</p>
          <h3>{name}</h3><p>{purpose}</p>
        </header>
        <div className="product-links">
          {productCategories.filter(page => page.stage === name).map((page, i) =>
            <motion.div key={page.slug} initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }}
              transition={{ duration: .4, delay: reduced ? 0 : (i % 2) * .07 }}>
              <Link className="product-link" to={productAreaPath + '/' + page.slug}>
                <img src={clayImage(page.slug)} alt="" loading="lazy" width="116" height="116"/>
                <div><h4>{page.title}</h4><p>{page.summary}</p></div>
                <ArrowUpRight className="product-link-arrow" size={18} aria-hidden/>
              </Link>
            </motion.div>)}
        </div>
      </section>)}
    </div>
  </section>;
}

export default function ProductHub() {
  const root = useRef<HTMLElement>(null);
  const start = useRef<HTMLSpanElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const stageNodes = useRef<(HTMLElement | null)[]>([]);
  return <ProductLayout><main className="strategy-page" ref={root}>
    <SEO title={productHub.eyebrow} description={productHub.subtext} url={productAreaPath}/>
    <HubHero start={start}/><StageTimeline title={title} stageNodes={stageNodes}/>
    <RocketFlight root={root} start={start} title={title} stageNodes={stageNodes}/>
  </main></ProductLayout>;
}
