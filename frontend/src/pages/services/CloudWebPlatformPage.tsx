import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { WebServiceGroups } from '@/components/services/web/WebServiceGroups';
import { Layers } from 'lucide-react';
import { WebServiceScene } from '@/components/services/web/scenes/WebServiceScene';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { MobileGate, MobileShell } from '@/components/mobile';
import { Button } from '@/components/ui/button';
import { webServicesHub, webServicesPath } from '@/data/servicesData';

export function WebServicesLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const content = (
    <main className="bg-manuscript-parchment text-manuscript-ink">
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
      <header className="grid items-center gap-8 pb-12 pt-16 md:grid-cols-[3fr_2fr] md:pt-36">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest">{webServicesHub.title}</p>
          <h1 className="mt-4 font-manuscript text-5xl leading-tight md:text-7xl">
            {webServicesHub.heroHeadline}
          </h1>
          <p className="my-6 max-w-2xl text-lg">{webServicesHub.heroSubtext}</p>
          <Button asChild size="lg" className="text-white">
            <Link to="/contact">{webServicesHub.ctaText}</Link>
          </Button>
        </div>
        <WebServiceScene scene="hub" icon={Layers} />
      </header>
      <WebServiceGroups />
    </div>
  );
}
