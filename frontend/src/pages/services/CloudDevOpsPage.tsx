import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { ServiceCaseStudyCarousel } from '@/components/services/ServiceCaseStudyCarousel';
import { ServiceJourney } from '@/components/services/ServiceJourney';
import type { ServiceData } from '@/data/servicesData';
import { buildBreadcrumbSchema, buildCanonical, buildFAQSchema, buildServiceSchema, SITE_URL } from '@/lib/seo';

interface CloudDevOpsPageProps { service: ServiceData; }

const pillars = [
  { number: '01', title: 'Cloud foundations', subtitle: 'Infrastructure that fits your product.', body: 'Design secure AWS and GCP environments with clear boundaries, repeatable provisioning and room to scale.', image: '/images/Cloud%20foundations.gif', tag: 'INFRASTRUCTURE' },
  { number: '02', title: 'Delivery pipelines', subtitle: 'Ship changes with confidence.', body: 'Automate build, test and release workflows so teams can deploy consistently without fragile manual steps.', image: '/images/Delivery%20pipelines.gif', tag: 'CI / CD' },
  { number: '03', title: 'Observability', subtitle: 'Know what is happening in production.', body: 'Bring logs, metrics and alerts together to spot issues sooner and make reliability visible to the team.', image: '/images/Observability.gif', tag: 'RELIABILITY' },
];

interface CapabilityBurstCardProps {
  pillar: (typeof pillars)[number];
  index: number;
  progress: import('framer-motion').MotionValue<number>;
  reducedMotion: boolean;
}

function CapabilityBurstCard({ pillar, index, progress, reducedMotion }: CapabilityBurstCardProps) {
  const [desktopLayout, setDesktopLayout] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const updateLayout = () => setDesktopLayout(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener('change', updateLayout);
    return () => mediaQuery.removeEventListener('change', updateLayout);
  }, []);

  const sideCard = index !== 1;
  const startX = desktopLayout ? (index === 0 ? '-100%' : index === 2 ? '100%' : '0%') : index === 0 ? '-7%' : index === 2 ? '7%' : '0%';
  const x = useTransform(progress, [0, 1], [startX, '0%']);
  const y = useTransform(progress, [0, 1], [desktopLayout && sideCard ? -60 : 24, 0]);
  const rotate = useTransform(progress, [0, 1], [desktopLayout ? (index === 0 ? -7 : index === 2 ? 7 : 0) : index === 0 ? -2 : index === 2 ? 2 : 0, 0]);
  const scale = useTransform(progress, [0, 1], [desktopLayout ? 0.84 : 0.98, 1]);
  const opacity = useTransform(progress, [0, 0.4, 1], [1, 0.94, 1]);

  return (
    <motion.article
      style={reducedMotion ? undefined : { x, y, rotate, scale, opacity, zIndex: pillars.length - index }}
      className={`group overflow-hidden rounded-[24px] border border-manuscript-walnut/15 bg-manuscript-parchmentLight ${index === 1 ? 'md:mt-12' : ''}`}
    >
      <div className="relative flex h-[240px] items-center justify-center overflow-hidden bg-manuscript-parchmentWarm p-8">
        <img src={pillar.image} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(91,58,31,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(91,58,31,.13)_1px,transparent_1px)] [background-size:32px_32px]" />
        <span className="absolute left-5 top-5 rounded-full bg-manuscript-parchmentLight px-3 py-1.5 font-mono text-[9px] font-bold tracking-[.14em] text-manuscript-copper">{pillar.tag}</span>
      </div>
      <div className="p-6 md:p-7"><div className="mb-4 font-mono text-xs text-manuscript-copper">{pillar.number} <span className="mx-2 text-manuscript-walnut/40">/</span> PLATFORM</div><h3 className="text-2xl font-semibold tracking-tight">{pillar.title}</h3><p className="mt-2 text-sm font-medium text-manuscript-inkSoft">{pillar.subtitle}</p><p className="mt-4 text-sm leading-relaxed text-manuscript-inkMuted">{pillar.body}</p></div>
    </motion.article>
  );
}

function AnimatedCloudFaq({ items, reducedMotion }: { items: { question: string; answer: string }[]; reducedMotion: boolean }) {
  return <section className="bg-manuscript-parchment py-20 text-manuscript-ink md:py-24" aria-labelledby="cloud-devops-faq-heading">
    <div className="mx-auto max-w-3xl px-6"><p className="chapter-eyebrow mb-6">FAQ</p>
      <motion.h2 id="cloud-devops-faq-heading" initial={reducedMotion ? false : { opacity: 0, x: -36 }} whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="mb-10 heading-manuscript text-[clamp(1.75rem,3vw,2.5rem)] text-manuscript-ink">Cloud & DevOps: FAQ</motion.h2>
      <div className="divide-y border-y divide-manuscript-walnut/20 border-manuscript-walnut/20">
        {items.map((item, index) => <motion.details key={item.question} initial={reducedMotion ? false : { opacity: 0, x: -42 }} whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, margin: '-24px' }} transition={{ duration: 0.38, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }} className="group py-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left"><h3 className="heading-manuscript text-xl text-manuscript-ink transition-colors group-hover:text-manuscript-rust">{item.question}</h3><span aria-hidden="true" className="mt-1 shrink-0 text-manuscript-copper transition-transform duration-200 group-open:rotate-45">+</span></summary>
          <p className="mt-4 max-w-2xl font-manuscriptBody text-[15px] leading-[1.75] text-manuscript-inkMuted">{item.answer}</p>
        </motion.details>)}
      </div>
    </div>
  </section>;
}

const cloudPlatforms = [
  { name: 'Amazon Web Services', short: 'AWS', image: '/images/Amazon%20Web%20Services.png', position: 'sm:col-start-1 sm:row-start-2', x: '-150%', y: '0%' },
  { name: 'Google Cloud Platform', short: 'GCP', image: '/images/Google%20Cloud%20Platform.png', position: 'sm:col-start-3 sm:row-start-2', x: '150%', y: '0%' },
  { name: 'Microsoft Azure', short: 'Azure', image: '/images/Microsoft%20Azure.png', position: 'sm:col-start-2 sm:row-start-3', x: '0%', y: '120%' },
];

function CloudPlatformCard({ platform, index, desktopLayout, reducedMotion }: { platform: (typeof cloudPlatforms)[number]; index: number; desktopLayout: boolean; reducedMotion: boolean }) {
  const radiusX = desktopLayout ? 330 : 70;
  const radiusY = desktopLayout ? 185 : 125;
  const angles = Array.from({ length: 9 }, (_, step) => (index * 120 + step * 45) * (Math.PI / 180));
  const xValues = angles.map((angle) => Math.round(radiusX * Math.cos(angle)));
  const yValues = angles.map((angle) => Math.round(radiusY * Math.sin(angle)));
  const card = <div className="flex h-[104px] w-[132px] flex-col items-center justify-center gap-2 p-3 sm:h-[126px] sm:w-[170px]"><img src={platform.image} alt={platform.name} loading="lazy" className="h-11 max-w-full object-contain mix-blend-multiply sm:h-14"/><span className="font-mono text-[10px] font-bold uppercase tracking-[.15em] text-manuscript-copper">{platform.short}</span></div>;

  return <motion.div aria-label={platform.name} className="absolute left-1/2 top-1/2 z-20 -ml-[66px] -mt-[52px] sm:-ml-[85px] sm:-mt-[63px]" animate={reducedMotion ? undefined : { x: xValues, y: yValues }} transition={reducedMotion ? undefined : { duration: 36, repeat: Infinity, ease: 'linear', delay: -index * 12 }}>{card}</motion.div>;
}

function CloudOrbitVisual({ reducedMotion }: { reducedMotion: boolean }) {
  const visualRef = useRef<HTMLDivElement>(null);
  const [desktopLayout, setDesktopLayout] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches);
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 640px)');
    const updateLayout = () => setDesktopLayout(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener('change', updateLayout);
    return () => mediaQuery.removeEventListener('change', updateLayout);
  }, []);
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start 82%', 'start 42%'] });
  const imagePulse = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.025, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.08, 0.2, 0.08]);
  const orbitSize = desktopLayout ? 'h-[420px] w-[760px]' : 'h-[340px] w-[min(100%,360px)]';

  return <div ref={visualRef} className="relative mx-auto flex min-h-[540px] max-w-[980px] items-center justify-center overflow-hidden sm:min-h-[620px]">
    <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-manuscript-walnut/15 ${orbitSize}`} />
    <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-manuscript-copper/20 ${desktopLayout ? 'h-[470px] w-[820px]' : 'h-[390px] w-[min(100%,400px)]'}`} />
    <motion.div aria-hidden="true" style={reducedMotion ? { opacity: 0 } : { opacity: glowOpacity }} className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-manuscript-gold/20 blur-3xl sm:h-[280px] sm:w-[280px]" />
    <motion.div style={reducedMotion ? undefined : { scale: imagePulse }} className="relative z-10 flex h-[200px] w-[200px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[6px] border-manuscript-parchment bg-manuscript-parchmentWarm shadow-[0_20px_55px_rgba(91,58,31,.18)] sm:h-[270px] sm:w-[270px]"><img src="/images/cloud&devops.png" alt="Cloud and DevOps infrastructure" className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-manuscript-ink/35 via-transparent to-transparent"/><span className="absolute bottom-5 rounded-full border border-white/60 bg-manuscript-parchment/90 px-4 py-2 font-mono text-[9px] font-bold uppercase tracking-[.15em] text-manuscript-ink">Cloud · DevOps</span></motion.div>
    {cloudPlatforms.map((platform, index) => <CloudPlatformCard key={platform.short} platform={platform} index={index} desktopLayout={desktopLayout} reducedMotion={reducedMotion} />)}
  </div>;
}

const operatingPrinciples = [
  { title: 'Secure by design', body: 'Access, network boundaries and secrets are part of the architecture from the start.' },
  { title: 'Automate the repeatable', body: 'Infrastructure and delivery steps are defined consistently, reviewed and versioned.' },
  { title: 'Operate with visibility', body: 'Useful telemetry and clear ownership help teams respond and improve over time.' },
];

function OperatingPrincipleCard({ item, index, progress, reducedMotion }: { item: (typeof operatingPrinciples)[number]; index: number; progress: import('framer-motion').MotionValue<number>; reducedMotion: boolean }) {
  const start = index / operatingPrinciples.length;
  const end = (index + 1) / operatingPrinciples.length;
  const active = useTransform(progress, [Math.max(0, start - 0.06), start, end - 0.04, end], [0, 1, 1, 0]);
  const borderColor = useTransform(active, [0, 1], ['rgba(91,58,31,0.15)', 'rgba(168,74,40,0.62)']);
  const backgroundColor = useTransform(active, [0, 1], ['#F7EFDB', '#F3E4CF']);
  const numberScale = useTransform(active, [0, 0.5, 1], [1, 1.12, 1]);
  const numberColor = useTransform(active, [0, 1], ['#A84A28', '#8B3A1F']);

  return (
    <motion.article style={reducedMotion ? undefined : { borderColor, backgroundColor }} className="relative flex gap-5 overflow-hidden rounded-2xl border border-manuscript-walnut/15 bg-manuscript-parchmentLight p-5 md:p-6">
      <motion.span style={reducedMotion ? undefined : { scale: numberScale, color: numberColor }} className="relative z-10 font-mono text-sm">0{index + 1}</motion.span>
      <div className="relative z-10"><h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-manuscript-inkMuted">{item.body}</p></div>
      <motion.div aria-hidden="true" style={reducedMotion ? { opacity: 0 } : { opacity: active }} className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_28px_rgba(168,74,40,.08)]" />
    </motion.article>
  );
}

export function CloudDevOpsPage({ service }: CloudDevOpsPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const capabilitiesRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: capabilitiesProgress } = useScroll({
    target: capabilitiesRef,
    offset: ['start 78%', 'start 42%'],
  });
  const operatingModelRef = useRef<HTMLElement>(null);
  const { scrollYProgress: operatingProgress } = useScroll({
    target: operatingModelRef,
    offset: ['start 78%', 'end 38%'],
  });
  const pulseY = useTransform(operatingProgress, [0, 1], ['0%', '100%']);
  const headingSweepX = useTransform(operatingProgress, [0, 1], ['-120%', '220%']);
  const description = 'Cloud infrastructure, CI/CD automation and production observability designed for secure, reliable growth.';
  const pageUrl = buildCanonical(`/services/${service.slug}`);
  return (
    <div className="min-h-screen bg-manuscript-parchment text-manuscript-ink">
      <SEO title={`Cloud & DevOps | AINCURU`} description={description} keywords="Cloud DevOps, AWS, GCP, Kubernetes, CI/CD, observability, cloud infrastructure" url={pageUrl} jsonLd={[
        buildServiceSchema({ name: 'Cloud & DevOps', description, slug: service.slug }),
        buildBreadcrumbSchema([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Services', url: `${SITE_URL}/services` }, { name: 'Cloud & DevOps', url: pageUrl }]),
        buildFAQSchema(service.faqs ?? []),
      ]} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-manuscript-parchment text-manuscript-ink">
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_46%,rgba(182,138,53,.18),transparent_36%),radial-gradient(ellipse_at_20%_90%,rgba(168,74,40,.08),transparent_45%),linear-gradient(135deg,#F5ECDC_0%,#EFE2C8_52%,#F7EFDB_100%)]" />
          <motion.div aria-hidden="true" initial={prefersReducedMotion ? false : { opacity: 0.12, scale: 0.88 }} animate={{ opacity: 0.3, scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 -z-10 [background-image:linear-gradient(rgba(91,58,31,.10)_1px,transparent_1px),linear-gradient(90deg,rgba(91,58,31,.10)_1px,transparent_1px)] [background-size:74px_74px] [mask-image:radial-gradient(ellipse_at_center,black_0%,black_38%,transparent_78%)]" />
          {!prefersReducedMotion && <motion.div aria-hidden="true" initial={{ x: '-120%', opacity: 0 }} animate={{ x: '120%', opacity: [0, 0.3, 0] }} transition={{ duration: 1.8, delay: 0.25, ease: 'easeInOut' }} className="pointer-events-none absolute inset-y-0 -z-0 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-manuscript-parchmentLight/30 to-transparent" />}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            {[
              { className: 'left-[48%] top-[18%] h-28 w-64 md:h-36 md:w-[26rem]', duration: 32, delay: -8, y: -16 },
              { className: 'left-[70%] top-[38%] h-24 w-56 md:h-32 md:w-[23rem]', duration: 38, delay: -21, y: 18 },
              { className: 'left-[37%] top-[62%] h-24 w-60 md:h-32 md:w-[25rem]', duration: 35, delay: -14, y: -12 },
              { className: 'left-[82%] top-[72%] h-20 w-48 md:h-28 md:w-[20rem]', duration: 42, delay: -30, y: 12 },
            ].map((cloud) => (
              <motion.div key={cloud.className} className={`absolute ${cloud.className}`} animate={prefersReducedMotion ? undefined : { x: [-24, 28, -24], y: [0, cloud.y, 0], scale: [1, 1.06, 1] }} transition={{ duration: cloud.duration, delay: cloud.delay, repeat: Infinity, ease: 'easeInOut' }}>
                <div className="absolute bottom-[12%] left-[8%] h-[52%] w-[84%] rounded-[999px] bg-gradient-to-b from-manuscript-walnut/15 via-manuscript-walnut/8 to-manuscript-walnut/3 blur-xl" />
                <div className="absolute bottom-[26%] left-[20%] h-[56%] w-[38%] rounded-full bg-gradient-to-br from-manuscript-parchmentLight/30 via-manuscript-parchmentLight/12 to-transparent blur-lg" />
                <div className="absolute bottom-[23%] left-[43%] h-[66%] w-[38%] rounded-full bg-gradient-to-br from-manuscript-parchmentLight/25 via-manuscript-parchmentLight/10 to-transparent blur-xl" />
                <div className="absolute bottom-[18%] left-[62%] h-[48%] w-[28%] rounded-full bg-gradient-to-br from-manuscript-gold/20 via-manuscript-parchmentLight/10 to-transparent blur-lg" />
              </motion.div>
            ))}
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(245,236,220,.28)_0%,rgba(245,236,220,.08)_48%,rgba(245,236,220,.24)_100%)]" />
          <div className="mx-auto grid min-h-[660px] max-w-[1360px] items-center gap-8 px-5 pb-10 pt-28 sm:px-8 md:min-h-[760px] md:pb-16 md:pt-36 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
            <div className="relative z-10 pb-8 lg:pb-0">
              <motion.p initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="mb-6 font-mono text-xs font-semibold uppercase tracking-[.25em] text-manuscript-copper">CLOUD ENGINEERING <span className="mx-2 text-manuscript-walnut/40">/</span> DEVOPS</motion.p>
              <h1 className="text-[clamp(3.2rem,7.5vw,7.1rem)] font-semibold leading-[.92] tracking-[-.06em]"><motion.span className="inline-block" initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}>Infrastructure</motion.span><br/><motion.span className="inline-block text-manuscript-copper" initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}>that moves</motion.span><br/><motion.span className="inline-block text-manuscript-copper" initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}>you.</motion.span></h1>
              <motion.p initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.72, ease: [0.22, 1, 0.36, 1] }} className="mt-7 max-w-[600px] text-base leading-relaxed text-manuscript-inkSoft md:text-lg">Build a dependable cloud foundation, release changes with confidence and understand how your systems perform in production.</motion.p>
              <motion.div initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 1.15, ease: [0.22, 1, 0.36, 1] }} className="mt-9 flex flex-wrap gap-3"><Link to="/contact" className="inline-flex items-center gap-3 rounded-full bg-manuscript-copper px-7 py-4 text-sm font-bold text-white transition hover:bg-manuscript-rustDeep">Talk to our engineers <span aria-hidden="true">↗</span></Link><a href="#cloud-capabilities" className="inline-flex items-center gap-3 rounded-full border border-manuscript-walnut/35 px-7 py-4 text-sm font-semibold text-manuscript-ink transition hover:border-manuscript-copper hover:text-manuscript-copper">Explore capabilities <span aria-hidden="true">↓</span></a></motion.div>
            </div>
            <div className="relative min-h-[410px] sm:min-h-[520px] lg:min-h-[650px]">
              <motion.div initial={prefersReducedMotion ? false : { opacity: 0, x: 52 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-0 bottom-0 top-6 overflow-hidden rounded-[48%_48%_8px_8px] bg-manuscript-parchmentWarm sm:top-0"><motion.img src="/images/cloud&devops.png" alt="Cloud and DevOps infrastructure" fetchPriority="high" className="h-full w-full object-cover object-center" animate={prefersReducedMotion ? undefined : { scale: [1, 1.035, 1], x: [0, -5, 0] }} transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}/><div className="absolute inset-0 bg-gradient-to-t from-manuscript-ink/55 via-transparent to-manuscript-ink/5"/></motion.div>
              <motion.div animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="absolute bottom-5 left-0 z-10 max-w-[260px] rounded-r-2xl bg-manuscript-gold p-5 sm:bottom-10 sm:left-[-28px] sm:max-w-[300px] sm:rounded-2xl"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-manuscript-inkSoft">Cloud · Delivery · Reliability</span><p className="mt-3 text-xl font-semibold leading-tight text-manuscript-ink sm:text-2xl">Infrastructure<br/>built to move.</p></motion.div>
              <motion.div animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }} transition={{ duration: 7, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-3 top-8 z-10 rounded-full border border-white/65 bg-manuscript-parchment/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-manuscript-ink backdrop-blur sm:right-6 sm:top-12 sm:px-5 sm:py-3">Secure · Scalable · Observable</motion.div>
            </div>
          </div>
          <div className="mx-auto grid max-w-[1320px] grid-cols-3 gap-3 border-t border-manuscript-walnut/20 px-6 py-5 font-mono text-[9px] uppercase tracking-[.15em] text-manuscript-inkMuted sm:text-xs md:px-10"><span><b className="mr-2 text-manuscript-copper">01</b>Provision</span><span><b className="mr-2 text-manuscript-copper">02</b>Deliver</span><span><b className="mr-2 text-manuscript-copper">03</b>Operate</span></div>
        </section>

        <section id="cloud-capabilities" className="scroll-mt-24 bg-manuscript-parchment px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1240px]"><div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end"><div><p className="mb-4 font-mono text-xs uppercase tracking-[.24em] text-manuscript-copper">01 / Cloud & DevOps capabilities</p><h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-.04em] md:text-6xl">A healthier way to run technology.</h2></div><p className="max-w-md text-sm leading-relaxed text-manuscript-inkMuted md:text-base">From the first cloud account to production operations, build the platform around your product and team.</p></div>
            <div ref={capabilitiesRef} className="relative grid gap-5 md:grid-cols-3">{pillars.map((pillar, index) => <CapabilityBurstCard key={pillar.number} pillar={pillar} index={index} progress={capabilitiesProgress} reducedMotion={Boolean(prefersReducedMotion)} />)}</div>
          </div>
        </section>

        <section ref={operatingModelRef} className="bg-manuscript-parchmentWarm px-6 py-16 md:px-10 md:py-20"><div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="mb-4 font-mono text-xs uppercase tracking-[.24em] text-manuscript-copper">02 / The operating model</p><div className="relative w-fit overflow-hidden"><h2 className="text-4xl font-semibold leading-tight tracking-[-.04em] md:text-5xl">Make reliability part of the workflow.</h2><motion.div aria-hidden="true" style={prefersReducedMotion ? { opacity: 0 } : { x: headingSweepX }} className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-manuscript-copper/25 to-transparent" /></div><p className="mt-5 max-w-lg text-base leading-relaxed text-manuscript-inkMuted">Good operations connect infrastructure, delivery and observability—so teams can move quickly without losing control.</p></div><div className="relative grid gap-3"><div aria-hidden="true" className="absolute bottom-8 left-[15px] top-8 w-px bg-manuscript-walnut/20"/><motion.div aria-hidden="true" style={prefersReducedMotion ? { opacity: 0 } : { y: pulseY }} className="absolute left-[13px] top-8 z-20 h-8 w-[5px] -translate-y-1/2 rounded-full bg-manuscript-copper shadow-[0_0_12px_rgba(168,74,40,.75)]"/>{operatingPrinciples.map((item, index) => <OperatingPrincipleCard key={item.title} item={item} index={index} progress={operatingProgress} reducedMotion={Boolean(prefersReducedMotion)} />)}</div></div></section>

        <ServiceJourney service={service} theme="manuscript" growthTree />

        <section className="overflow-hidden bg-manuscript-parchment px-6 py-20 text-manuscript-ink md:px-10 md:py-24"><div className="mx-auto max-w-[1240px]"><div className="mb-10"><p className="mb-4 font-mono text-xs uppercase tracking-[.24em] text-manuscript-copper">03 / Technology</p><h2 className="text-4xl font-semibold leading-tight tracking-[-.04em] md:text-5xl">Cloud platforms<br/>built around your needs.</h2><p className="mt-4 max-w-xl text-base leading-relaxed text-manuscript-inkMuted">AWS, Google Cloud and Microsoft Azure—selected to fit your infrastructure, delivery and operations.</p></div><CloudOrbitVisual reducedMotion={Boolean(prefersReducedMotion)} /></div></section>

        <AnimatedCloudFaq items={service.faqs ?? []} reducedMotion={Boolean(prefersReducedMotion)} />
        <section className="bg-manuscript-parchment px-6 pb-20 md:px-10 md:pb-28"><div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-7 rounded-[28px] border border-manuscript-walnut/15 bg-manuscript-parchmentWarm p-8 text-manuscript-ink sm:p-10 md:flex-row md:items-center md:p-12"><div><p className="mb-3 font-mono text-xs font-bold uppercase tracking-[.22em] text-manuscript-copper">Ready to strengthen your platform?</p><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-.04em] md:text-5xl">Build the foundation your product can grow on.</h2></div><Link to="/contact" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-manuscript-copper px-7 py-4 font-semibold text-white transition hover:bg-manuscript-rustDeep">Talk to our engineers <span aria-hidden="true">↗</span></Link></div></section>
      </main>
      <Footer />
    </div>
  );
}
