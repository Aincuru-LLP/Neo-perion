import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { aiAutomationCategories, aiAutomationProcess } from '@/data/aiAutomationData';
import { buildBreadcrumbSchema, buildCanonical, buildServiceSchema, SITE_URL } from '@/lib/seo';

const categoryDescriptions = [
  'Let agents handle repeat multi-step work end to end.',
  'Answer enquiries on WhatsApp, web and phone, at any hour.',
  'Give staff instant, sourced answers from company knowledge.',
  'Turn past data into forecasts, scores and recommendations.',
  'One trusted view of the numbers that run the business.',
  'Automate visual checks from images and video.',
  'Stop typing details out of documents by hand.',
  'Web, mobile and SaaS products with intelligence built in.',
  'Make your systems share data automatically.',
  'Know where AI fits, and keep it safe and controlled.',
];

export function AIAutomationHubPage() {
  const description = 'AI agents, assistants and automations designed around your real processes and data, connected to the tools your team already uses.';
  return (
    <div className="min-h-screen bg-manuscript-ink text-manuscript-parchmentLight">
      <SEO title="AI & Automation Services | AINCURU" description={description} url={buildCanonical('/services/ai-automation')} jsonLd={[
        buildServiceSchema({ name: 'AI & Automation', description, slug: 'ai-automation' }),
        buildBreadcrumbSchema([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Services', url: `${SITE_URL}/services` }, { name: 'AI & Automation', url: `${SITE_URL}/services/ai-automation` }]),
      ]} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-manuscript-ink px-6 pb-20 pt-32 md:pb-28 md:pt-40">
          <div aria-hidden className="absolute inset-0 -z-10 opacity-25 [background-image:linear-gradient(rgba(220,190,150,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(220,190,150,.13)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_right,black,transparent_85%)]" />
          <div aria-hidden className="absolute -right-36 top-20 -z-10 h-[520px] w-[520px] rounded-full border border-manuscript-copper/25 after:absolute after:inset-12 after:rounded-full after:border after:border-manuscript-copper/20 before:absolute before:inset-24 before:rounded-full before:border before:border-dashed before:border-manuscript-copper/20 md:right-[8%]" />
          <div className="mx-auto grid max-w-[1240px] items-end gap-12 lg:grid-cols-[1.25fr_.75fr]">
            <div className="relative">
              <nav aria-label="Breadcrumb" className="mb-12 flex flex-wrap items-center gap-3 text-xs text-white/55"><Link to="/" className="transition hover:text-manuscript-copper">Home</Link><span aria-hidden="true">/</span><Link to="/services" className="transition hover:text-manuscript-copper">Services</Link><span aria-hidden="true">/</span><span className="text-manuscript-copper">AI & Automation</span></nav>
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-manuscript-copper">AINCURU / Systems for real work</p>
              <h1 className="max-w-[900px] font-manuscript text-[clamp(3.2rem,8vw,7.5rem)] font-medium leading-[.94] tracking-[-0.045em]">AI that works <span className="text-manuscript-copper">in the flow</span> of your business.</h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl">We design agents, assistants and automations around your real processes and data, then connect them to the tools your team already uses.</p>
              <div className="mt-10 flex flex-wrap gap-4"><Link to="/contact" className="inline-flex items-center gap-4 border border-manuscript-copper bg-manuscript-copper px-6 py-4 text-sm font-bold text-manuscript-ink transition hover:bg-manuscript-rustDeep hover:text-white">Book a discovery call <span aria-hidden="true">↗</span></Link><a href="#capabilities" className="inline-flex items-center gap-3 border border-white/20 px-6 py-4 text-sm font-semibold text-white/80 transition hover:border-manuscript-copper hover:text-manuscript-copper">Explore capabilities <span aria-hidden="true">↓</span></a></div>
            </div>
            <div className="relative hidden min-h-[300px] items-end justify-end lg:flex">
              <div className="absolute right-6 top-8 h-48 w-48 rounded-full border border-manuscript-copper/30" /><div className="absolute right-16 top-16 h-28 w-28 rounded-full border border-dashed border-manuscript-copper/40" />
              <div className="relative max-w-[310px] border-l border-manuscript-copper/60 pl-5 pb-2"><p className="font-mono text-[10px] uppercase tracking-[.25em] text-manuscript-copper">A system, not a feature</p><p className="mt-4 font-manuscript text-3xl leading-tight">Process. Data. People.<br />Then intelligence.</p><div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[.18em] text-white/45"><span className="h-px w-8 bg-manuscript-copper/60" /> Designed around your work</div></div>
            </div>
          </div>
          <div className="mx-auto mt-20 flex max-w-[1240px] items-center gap-4 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[.22em] text-white/40"><span className="text-manuscript-copper">01</span><span>Find a capability</span><span className="h-px w-10 bg-manuscript-copper/40"/><span>Explore the work</span><span className="hidden h-px w-10 bg-manuscript-copper/40 sm:block"/><span className="hidden sm:inline">Build with intent</span></div>
        </section>

        <section id="capabilities" className="scroll-mt-24 bg-manuscript-parchment px-6 py-20 text-manuscript-ink md:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-12 grid gap-6 border-b border-manuscript-walnut/20 pb-8 md:grid-cols-[1fr_auto] md:items-end"><div><p className="mb-4 font-mono text-xs uppercase tracking-[.28em] text-manuscript-copper">The field guide · 10 capabilities</p><h2 className="max-w-3xl font-manuscript text-4xl font-medium leading-tight md:text-6xl">A practical path into AI.</h2></div><p className="max-w-sm text-sm leading-relaxed text-manuscript-inkSoft">Choose a starting point. Each capability is shaped around your workflows, existing systems and the people who use them.</p></div>
            <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{aiAutomationCategories.map((category, index) => <Link key={category.slug} to={`/services/ai-automation/${category.slug}`} className="group grid min-h-[185px] grid-cols-[52px_1fr] gap-4 border-b border-manuscript-walnut/20 py-7 transition-colors hover:border-manuscript-copper/70">
              <span className="pt-1 font-mono text-xs text-manuscript-copper">{String(index + 1).padStart(2, '0')}</span><span className="flex flex-col"><span className="flex items-start justify-between gap-3"><span className="font-manuscript text-xl font-semibold leading-snug md:text-2xl">{category.title}</span><span aria-hidden="true" className="mt-1 text-lg text-manuscript-copper transition-transform group-hover:translate-x-1">↗</span></span><span className="mt-3 text-sm leading-relaxed text-manuscript-inkSoft">{categoryDescriptions[index]}</span><span className="mt-5 font-mono text-[10px] uppercase tracking-[.18em] text-manuscript-copper/80">Explore capability</span></span>
            </Link>)}</div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-manuscript-ink px-6 py-20 md:py-28"><div className="mx-auto max-w-[1240px]"><div className="mb-12 max-w-2xl"><p className="mb-4 font-mono text-xs uppercase tracking-[.28em] text-manuscript-copper">Our process</p><h2 className="font-manuscript text-4xl font-medium leading-tight md:text-5xl">Built around your business, not the buzzwords.</h2><p className="mt-4 text-manuscript-parchmentLight/60">A clear path from understanding the work to running a system people can rely on.</p></div><div className="grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">{aiAutomationProcess.map((step, index) => <article key={step.title} className="min-h-[230px] border-b border-r border-white/15 p-6 md:p-7"><span className="font-mono text-xs text-manuscript-copper">0{index + 1} / 04</span><h3 className="mt-9 font-manuscript text-2xl font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/60">{step.description}</p></article>)}</div></div></section>
        <section className="bg-manuscript-parchment px-6 py-16 text-manuscript-ink md:py-20"><div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 border-t-2 border-manuscript-copper pt-8 md:flex-row md:items-center"><div><p className="mb-3 font-mono text-xs uppercase tracking-[.28em] text-manuscript-copper">Start with the right question</p><h2 className="max-w-2xl font-manuscript text-3xl font-medium md:text-5xl">Find the useful AI opportunity in your business.</h2></div><Link to="/contact" className="inline-flex shrink-0 items-center gap-3 border border-manuscript-ink/25 px-6 py-4 text-sm font-bold transition hover:border-manuscript-copper hover:bg-manuscript-copper hover:text-white">Book a discovery call <span aria-hidden="true">↗</span></Link></div></section>
      </main>
      <Footer />
    </div>
  );
}
