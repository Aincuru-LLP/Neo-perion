import { useEffect, useRef } from 'react';
import type { ServiceData } from '@/data/servicesData';

export function WebServiceProcess({ steps }: { steps: ServiceData['process'] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    let disposed = false;
    let revert: (() => void) | undefined;

    async function attachTimeline() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'),
      ]);
      if (disposed || !element) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      revert = () => media.revert();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const rails = element.querySelectorAll('.ws-process-fill');
        gsap.fromTo(rails, { '--fill': 0 }, {
          '--fill': 1, duration: 1, stagger: 1, ease: 'none',
          scrollTrigger: { trigger: element, start: 'top 82%', end: 'bottom 45%', scrub: true },
        });
      });
    }

    void attachTimeline();
    return () => { disposed = true; revert?.(); };
  }, []);

  return (
    <section className="py-16">
      <h2 className="mb-8 font-manuscript text-4xl">How we work</h2>
      <ol ref={list} className="ws-process grid md:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.step} className="relative min-w-0 pb-7 pl-14 last:pb-0 md:pl-0 md:pr-6 md:pt-14 md:pb-0">
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="ws-process-rail"><span className="ws-process-fill" /></span>
            )}
            <span aria-hidden="true" className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-manuscript-copper bg-manuscript-parchmentLight font-mono text-sm text-manuscript-walnutDeep">{step.step}</span>
            <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
