import { useEffect } from 'react';
import { Outlet, useLocation, useMatch } from 'react-router-dom';
import { WebServiceGroups } from '@/components/services/web/WebServiceGroups';
import NotFound from '@/pages/NotFound';
import { WebServiceHero } from '@/components/services/web/WebServiceHero';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { MobileGate, MobileShell } from '@/components/mobile';
import { webCategories, webServicesHub, webServicesPath } from '@/data/servicesData';

export function WebServicesLayout() {
  const { pathname } = useLocation();
  const match = useMatch(webServicesPath + '/:slug');
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  if (match && !webCategories.some(category => category.slug === match.params.slug)) return <NotFound />;

  const content = (
    <main className="ws-page bg-manuscript-parchment text-manuscript-ink">
      <Outlet />
    </main>
  );
  return (
    <MobileGate
      fallback={
        <>
          <Header />
          {content}
          <Footer />
        </>
      }
    >
      <MobileShell>{content}</MobileShell>
    </MobileGate>
  );
}

export function CloudWebPlatformPage() {
  return (
    <div className="container mx-auto max-w-6xl px-6 pb-20">
      <SEO
        title={webServicesHub.title}
        description={webServicesHub.heroSubtext}
        url={webServicesPath}
      />
      <WebServiceHero />
      <WebServiceGroups />
    </div>
  );
}
