import { Link, useParams } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { ServiceFaqSection } from '@/components/services/ServiceFaqSection';
import { ProjectLink, WebServiceHero } from '@/components/services/web/WebServiceHero';
import { WebServiceCapabilities } from '@/components/services/web/WebServiceCapabilities';
import { WebServiceProblem, WebServiceExample } from '@/components/services/web/WebServiceExample';
import { WebServiceProcess } from '@/components/services/web/WebServiceProcess';
import '@/components/services/web/webServices.css';
import { webCategories, webServicesHub, webServicesPath } from '@/data/servicesData';

export function WebServiceCategoryPage() {
  const { slug } = useParams();
  const service = webCategories.find(category => category.slug === slug);

  if (!service) {
    return (
      <section className="container px-6 py-36">
        <SEO title="Service not found" description="Browse AINCURU web services." url={webServicesPath} />
        <h1 className="mb-6 font-manuscript text-5xl">Service not found</h1>
        <Link to={webServicesPath} className="underline">Browse {webServicesHub.title}</Link>
      </section>
    );
  }

  return (
    <article key={service.slug} className="container mx-auto max-w-6xl px-6 pb-16">
      <SEO title={service.title} description={service.heroSubtext} url={webServicesPath + '/' + service.slug} />
      <WebServiceHero service={service} />
      <WebServiceProblem service={service} />
      <WebServiceCapabilities service={service} />
      <WebServiceExample service={service} />
      <WebServiceProcess steps={service.process} />
      <ServiceFaqSection key={service.slug} service={service} />
      <footer className="ws-aurora mt-8 py-16 text-center"><ProjectLink label={service.ctaText} /></footer>
    </article>
  );
}
