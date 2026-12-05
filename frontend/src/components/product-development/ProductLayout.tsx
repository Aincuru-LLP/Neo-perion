import { useEffect, type ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileGate, MobileShell } from '@/components/mobile';
import { useLocation } from 'react-router-dom';
import './ProductCategoryPage.css';

export function ProductLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    // Lazy route content can mount after the router's scroll reset.
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return <MobileGate fallback={<><Header/>{children}<Footer/></>}>
    <MobileShell>{children}</MobileShell>
  </MobileGate>;
}

export function clayImage(slug: string) {
  return '/images/product-clay/' + slug + '.jpg';
}
