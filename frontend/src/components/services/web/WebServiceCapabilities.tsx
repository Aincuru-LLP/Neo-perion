import type { LucideIcon } from 'lucide-react';
import { motion, useReducedMotion, useSpring } from 'motion/react';
import type { WebCategory } from '@/data/servicesData';

function CapabilityCard({ card, Icon, index }: {
  card: WebCategory['solutions'][number];
  Icon: LucideIcon;
  index: number;
}) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 200, damping: 32 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 32 });
  function reset() { rotateX.set(0); rotateY.set(0); }
  return (
    <li className="[perspective:900px]" onPointerLeave={reset} onPointerCancel={reset}
      onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        const angle = (fraction: number) => Math.max(-6, Math.min(6, (fraction - 0.5) * 12));
        rotateX.set(-angle((event.clientY - rect.top) / rect.height));
        rotateY.set(angle((event.clientX - rect.left) / rect.width));
      }}>
      <motion.div className="ws-capability h-full rounded-2xl border border-manuscriptAlpha-ink-20 bg-manuscript-parchmentLight p-7 md:p-9"
        initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.35, delay: reduced ? 0 : index % 2 * 0.08 }}
        style={reduced ? undefined : { rotateX, rotateY }}>
        <motion.span className="mb-7 inline-flex rounded-xl border border-manuscriptAlpha-ink-20 p-3 text-manuscript-copper"
          initial={false} whileInView="drawn" viewport={{ once: true }}
          variants={{ drawn: { strokeDashoffset: 0 } }}
          style={{ strokeDasharray: 100, strokeDashoffset: reduced ? 0 : 100 }}
          transition={{ duration: reduced ? 0 : 1.2, ease: 'easeOut' }}>
          <Icon aria-hidden="true" size={30} strokeWidth={1.5} />
        </motion.span>
        <h3 className="font-manuscript text-2xl leading-tight md:text-3xl">{card.title}</h3>
        <p className="mt-3 text-manuscript-inkSoft">{card.valueLine}</p>
      </motion.div>
    </li>
  );
}

export function WebServiceCapabilities({ service }: { service: WebCategory }) {
  return (
    <section className="py-12">
      <h2 className="mb-6 font-manuscript text-4xl">What we build</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {service.solutions.map((card, index) => <CapabilityCard key={card.title} card={card} Icon={service.icon} index={index} />)}
      </ul>
    </section>
  );
}
