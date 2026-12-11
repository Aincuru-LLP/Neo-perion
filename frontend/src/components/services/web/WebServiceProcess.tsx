import { PaperLaunch } from './PaperLaunch';
import { useEffect, useRef, useState } from 'react';
import type { ServiceData } from '@/data/servicesData';
import { ClayImage } from './WebServiceHero';

const scenes = [
  ['discover', 'A team discusses project goals around a table covered in research notes.'],
  ['design', 'Two designers arrange interface panels on a clay browser prototype.'],
  ['build', 'Developers review code beside a laptop and testing checklist.'],
  ['launch', 'A team celebrates a finished website beside a paper rocket.'],
];

function Workspace({ index }: { index: number }) {
  return <div className="ws-workspace" key={index}>
    <ClayImage name={scenes[index][0]} alt={scenes[index][1]} />
    {index === 3 && <PaperLaunch className="ws-flight" />}
  </div>;
}

export function WebServiceProcess({ steps }: { steps: ServiceData['process'] }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const element = list.current;
    if (!element) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function trackStages() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (disposed || !element) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      cleanup = () => media.revert();
      media.add('(min-width: 768px)', () => {
        Array.from(element.children).forEach((item, index) => {
          ScrollTrigger.create({
            trigger: item, start: 'top 55%', end: 'bottom 55%',
            onEnter: () => setActive(index), onEnterBack: () => setActive(index),
          });
        });
      });
      media.add('(prefers-reduced-motion: no-preference)', () => {
        Array.from(element.children).slice(0, -1).forEach(item => {
          gsap.fromTo(item, { '--rail-progress': '0%' }, {
            '--rail-progress': '100%', ease: 'none',
            scrollTrigger: { trigger: item, start: 'top 55%', end: 'bottom 55%', scrub: true },
          });
        });
      });
    }
    void trackStages();
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return <section className="ws-process">
    <h2>How we work</h2>
    <div className="ws-story">
      <div className="ws-sticky"><Workspace index={active} /></div>
      <ol ref={list}>{steps.map((step, index) =>
        <li key={step.step} className={index <= active ? 'ws-reached' : ''}>
          <div className="ws-mobile-stage"><Workspace index={index} /></div>
          <span className="ws-step" aria-hidden="true">{step.step}</span>
          <h3>{step.title}</h3><p>{step.description}</p>
        </li>)}</ol>
    </div>
  </section>;
}
