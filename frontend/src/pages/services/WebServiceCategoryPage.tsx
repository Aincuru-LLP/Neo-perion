import { useParams } from 'react-router-dom';
import NotFound from '@/pages/NotFound';
import { SEO } from '@/components/SEO';
import { ServiceFaqSection } from '@/components/services/ServiceFaqSection';
import { WebServiceHero } from '@/components/services/web/WebServiceHero';
import { WebServiceCapabilities } from '@/components/services/web/WebServiceCapabilities';
import { WebServiceProblem, WebServiceExample } from '@/components/services/web/WebServiceExample';
import { WebServiceProcess } from '@/components/services/web/WebServiceProcess';
import '@/components/services/web/webServices.css';
import { webCategories, webServicesPath } from '@/data/servicesData';

export function WebServiceCategoryPage() {
  const { slug } = useParams();
  const service = webCategories.find(category => category.slug === slug);

  if (!service) return <NotFound />;

  return (
    <article key={service.slug} className="container mx-auto max-w-6xl px-6 pb-16">
      <SEO title={service.title} description={service.heroSubtext} url={webServicesPath + '/' + service.slug} />
      <WebServiceHero service={service} />
      <WebServiceProblem service={service} />
      <WebServiceCapabilities service={service} />
      <WebServiceExample service={service} />
      <WebServiceProcess steps={service.process} />
      <ServiceFaqSection key={service.slug} service={service} />
    </article>
  );
}
