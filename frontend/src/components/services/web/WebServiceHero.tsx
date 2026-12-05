import { PaperLaunch } from './PaperLaunch';
import { CategoryMotion } from './CategoryMotion';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { webServicesHub, webServicesPath, type WebCategory } from '@/data/servicesData';

export function ClayImage({ name, alt, priority = false, className = '' }: {
  name: string; alt: string; priority?: boolean; className?: string;
}) {
  return <img src={'/images/web-services/' + name + '.webp'} alt={alt}
    width={512} height={512} decoding="async"
    loading={priority ? 'eager' : 'lazy'} className={'ws-clay ' + className} />;
}

export function ProjectLink({ label }: { label: string }) {
  return <Button asChild size="lg" className="ws-project">
    <Link to="/contact">{label}<ArrowRight size={18} aria-hidden="true" /></Link>
  </Button>;
}

export function WebServiceHero({ service }: { service?: WebCategory }) {
  const content = service ?? webServicesHub;
  return <header className="ws-hero">
    <div>
      {service && <Link className="ws-back" to={webServicesPath}><ChevronLeft size={16} />Web Services</Link>}
      <p className="ws-eyebrow">{service?.tagline ?? webServicesHub.title}</p>
      <h1>{content.heroHeadline}</h1>
      <p className="ws-intro">{content.heroSubtext}</p>
      <ProjectLink label={content.ctaText} />
    </div>
    <div className="ws-hero-art">
      <ClayImage name={service?.slug ?? 'studio'} alt={service?.imageAlt ?? 'A clay studio team plans a website around a browser prototype, laptop and sitemap.'} priority />
      {service ? <CategoryMotion key={service.slug} service={service} /> : <PaperLaunch className="ws-hero-launch" />}
    </div>
  </header>;
}
