import { ArrowRight, ChevronLeft } from 'lucide-react';
import { motion, useReducedMotion, useSpring } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { WebServiceScene } from './scenes/WebServiceScene';
import { webServicesHub, webServicesPath, type WebCategory } from '@/data/servicesData';

export function ProjectLink({ label }: { label: string }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 240, damping: 32 });
  const y = useSpring(0, { stiffness: 240, damping: 32 });
  function reset() { x.set(0); y.set(0); }
  return (
    <span className="inline-flex py-2" onPointerLeave={reset} onPointerCancel={reset}
      onFocusCapture={reset} onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
        y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 8);
      }}>
      <motion.span className="inline-flex" style={reduced ? undefined : { x, y }}>
        <Button asChild size="lg" className="rounded-full text-white">
          <Link to="/contact">{label}<ArrowRight aria-hidden="true" /></Link>
        </Button>
      </motion.span>
    </span>
  );
}

export function WebServiceHero({ service }: { service: WebCategory }) {
  const reduced = useReducedMotion();
  return (
    <header className="grid items-center gap-8 py-16 md:grid-cols-[3fr_2fr] md:pt-36">
      <div>
        <Link to={webServicesPath} className="inline-flex items-center gap-1 text-sm underline underline-offset-4"><ChevronLeft size={15} aria-hidden="true" />{webServicesHub.title}</Link>
        <p className="mt-8 text-sm font-bold uppercase tracking-widest">{service.title}</p>
        <h1 className="mt-3 font-manuscript text-5xl leading-tight md:text-6xl lg:text-7xl">
          <span className="sr-only">{service.heroHeadline}</span>
          <span aria-hidden="true">{service.heroHeadline.split(' ').map((word, index) => (
            <span key={index}>
              <motion.span className="inline-block" initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: reduced ? 0 : index * 0.045 }}>
                {word}
              </motion.span>{' '}
            </span>
          ))}</span>
        </h1>
        <p className="my-6 max-w-2xl text-lg">{service.heroSubtext}</p>
        <ProjectLink label={service.ctaText} />
      </div>
      <WebServiceScene scene={service.scene} icon={service.icon} />
    </header>
  );
}
