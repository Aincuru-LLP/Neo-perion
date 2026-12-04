import { motion, useReducedMotion } from 'motion/react';
import type { WebCategory } from '@/data/servicesData';

const offsets = [
  { x: -7, y: 3, rotate: -12 }, { x: 9, y: -5, rotate: 14 },
  { x: 3, y: 8, rotate: 9 }, { x: 12, y: 3, rotate: -8 },
];

function Tiles({ state }: { state: 'drift' | 'before' | 'after' }) {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden="true" className={'ws-tiles ws-tiles-' + state}>
      {offsets.map((offset, index) => (
        <motion.span key={index} className="ws-tile"
          initial={reduced && state === 'after' ? false : offset}
          whileInView={state === 'after' ? { x: 0, y: 0, rotate: 0 } :
            state === 'drift' && !reduced ? { ...offset, y: [offset.y, offset.y - 4, offset.y] } : offset}
          viewport={{ once: true, amount: 0.5 }}
          transition={state === 'after' ? { type: 'spring', stiffness: 210, damping: 23, delay: reduced ? 0 : index * 0.09 } :
            { duration: reduced ? 0 : 3.2, ease: 'easeInOut', delay: reduced ? 0 : index * 0.12 }}>
          <i /><i />
        </motion.span>
      ))}
    </div>
  );
}

export function WebServiceProblem({ service }: { service: WebCategory }) {
  return (
    <section className="grid items-center gap-8 border-y border-manuscriptAlpha-ink-20 py-12 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest">Problem</p>
        <h2 className="my-4 max-w-3xl font-manuscript text-4xl">{service.problem.headline}</h2>
        <p className="max-w-2xl">{service.problem.body}</p>
      </div>
      <Tiles state="drift" />
    </section>
  );
}

export function WebServiceExample({ service }: { service: WebCategory }) {
  return (
    <section className="rounded-2xl bg-manuscript-parchmentWarm p-6 md:p-10">
      <p className="text-sm font-bold uppercase tracking-widest">Illustrative</p>
      <h2 className="my-3 font-manuscript text-4xl">Example</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {(['before', 'after'] as const).map(state => (
          <div key={state} className="rounded-xl border border-manuscriptAlpha-ink-20 bg-manuscript-parchmentLight p-6">
            <Tiles state={state} />
            <h3 className="mt-5 font-bold">{state === 'before' ? 'Before' : 'After'}</h3>
            <p className="mt-2">{state === 'before' ? service.caseStudy.problem : service.caseStudy.solution}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
