import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { webServiceGroups, webServicesPath, type WebCategory } from '@/data/servicesData';
import './webServices.css';

function CategoryCard({ category, index }: { category: WebCategory; index: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.li initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : index * 0.045 }}>
      <Link to={webServicesPath + '/' + category.slug} className="ws-group-card"
        onPointerMove={event => {
          if (reduced || event.pointerType !== 'mouse') return;
          const link = event.currentTarget;
          const rect = link.getBoundingClientRect();
          link.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
          link.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
        }}>
        <span className="mb-6 flex items-start justify-between text-manuscript-copper">
          <category.icon aria-hidden="true" size={28} strokeWidth={1.6} />
          <ArrowUpRight aria-hidden="true" size={20} />
        </span>
        <h3 className="text-xl font-bold leading-tight">{category.tagline}</h3>
        <p className="mt-2 text-manuscript-inkSoft">{category.description}</p>
      </Link>
    </motion.li>
  );
}

export function WebServiceGroups() {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState(webServiceGroups[0].id);
  useEffect(() => {
    const bar = nav.current;
    if (!bar) return;
    const sections = webServiceGroups.map(group => document.getElementById(group.id));
    const target = sections.find(section => section && '#' + section.id === window.location.hash);
    target?.scrollIntoView({ behavior: 'instant' });
    let frame = 0;
    function update() {
      frame = 0;
      const line = bar!.getBoundingClientRect().bottom + 24;
      const current = sections.filter(section => section && section.getBoundingClientRect().top <= line).pop();
      setActive(current?.id ?? webServiceGroups[0].id);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <>
      <nav ref={nav} aria-label="Web service groups" className="ws-group-nav">
        {webServiceGroups.map(group => (
          <a key={group.id} href={'#' + group.id} aria-current={active === group.id ? 'location' : undefined}>
            {group.title}
          </a>
        ))}
      </nav>
      {webServiceGroups.map(group => (
        <section key={group.id} id={group.id} aria-labelledby={group.id + '-title'} tabIndex={-1} className="ws-group-section">
          <h2 id={group.id + '-title'} className="mb-5 font-manuscript text-3xl">{group.title}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} />)}
          </ul>
        </section>
      ))}
    </>
  );
}
