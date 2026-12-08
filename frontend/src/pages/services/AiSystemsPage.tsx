import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { FAQBlock, type FAQItem } from '@/components/shared/FAQBlock';
import type { ServiceData } from '@/data/servicesData';
import { buildBreadcrumbSchema, buildCanonical, buildFAQSchema, buildServiceSchema, SITE_URL } from '@/lib/seo';

interface Props { service: ServiceData; }

const aiSystemsFaqs: FAQItem[] = [
  { question: 'What kinds of AI systems do you build?', answer: 'We build retrieval-augmented generation (RAG) systems, custom LLM integrations, AI assistants and agents tailored to your business data and workflows.' },
  { question: 'How do you make AI answers easier to verify?', answer: 'Where the use case allows, we ground responses in approved source material and return citations. We also evaluate outputs and define escalation paths for uncertain or sensitive requests.' },
  { question: 'Which AI models do you work with?', answer: 'We select models and deployment patterns based on your requirements for quality, privacy, latency, cost and data residency. Options can include managed APIs or self-hosted models.' },
];

function AnimatedFaqRows({ items, reducedMotion }: { items: FAQItem[]; reducedMotion: boolean }) {
  return <div className="divide-y border-y divide-manuscript-walnut/20 border-manuscript-walnut/20">
    {items.map((item, index) => <motion.details key={item.question} initial={reducedMotion ? false : { opacity: 0, x: -42 }} whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, margin: '-24px' }} transition={{ duration: 0.38, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }} className="group py-6">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left"><h3 className="heading-manuscript text-xl text-manuscript-ink transition-colors group-hover:text-manuscript-rust">{item.question}</h3><span aria-hidden="true" className="mt-1 shrink-0 text-manuscript-copper transition-transform duration-200 group-open:rotate-45">+</span></summary>
      <p className="mt-4 max-w-2xl font-manuscriptBody text-[15px] leading-[1.75] text-manuscript-inkMuted">{item.answer}</p>
    </motion.details>)}
  </div>;
}

function AnimatedSystemsFaq({ items, reducedMotion }: { items: FAQItem[]; reducedMotion: boolean }) {
  return <section className="bg-manuscript-parchmentLight py-20 text-manuscript-ink md:py-24" aria-labelledby="ai-systems-faq-title">
    <div className="mx-auto max-w-3xl px-6"><p className="chapter-eyebrow mb-6">FAQ</p>
      <motion.h2 id="ai-systems-faq-title" initial={reducedMotion ? false : { opacity: 0, x: -36 }} whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="mb-10 heading-manuscript text-[clamp(1.75rem,3vw,2.5rem)] text-manuscript-ink">AI Systems & Intelligent Automation: FAQ</motion.h2>
      <AnimatedFaqRows items={items} reducedMotion={reducedMotion} />
    </div>
  </section>;
}

const capabilities = [
  { title: 'AI assistants', description: 'Role-specific assistants grounded in your business knowledge.', image: '/images/ai%20assistent.png', key: '01', tag: 'KNOWLEDGE', className: 'md:mt-16' },
  { title: 'AI agents', description: 'Task-focused agents that use approved tools and hand work to people when needed.', image: '/images/ai%20agent.jpg', key: '02', tag: 'ACTION', className: '' },
  { title: 'Workflow automation', description: 'Connect multi-step processes across teams and existing systems.', image: '/images/workflow%20automation.png', key: '03', tag: 'OPERATIONS', className: 'md:mt-16' },
];

const trustedLogos = [
  { src: '/images/lexizfy.png', alt: 'Lexizfy' }, { src: '/images/izhaiyam.png', alt: 'Izhaiyam' },
  { src: '/images/krishna%20packers.png', alt: 'Krishna Packers' }, { src: '/images/holo%20mehnd.png', alt: 'Holo Mehndi' },
  { src: '/images/mas%20trader%20logo.jpeg', alt: 'MAS Trader' }, { src: '/images/fritado-logo.png', alt: 'Fritado', className: 'mix-blend-multiply' },
  { src: '/images/images.png', alt: 'Garden City University' },
];

const technologyGroups = [
  { title: 'AI Models', items: ['Google Gemini', 'OpenAI GPT', 'Anthropic Claude', 'Llama'], images: ['/images/gemini.webp', '/images/chat%20gpt.jpg', '/images/Claude.webp', '/images/Llama%203.jpeg'] },
  { title: 'AI Agent Frameworks', items: ['LangChain', 'LangGraph', 'CrewAI', 'LlamaIndex'], images: ['/images/LangChain.avif', '/images/LangGraph.png', '/images/CrewAI.webp', '/images/LlamaIndex.png'] },
  { title: 'LLMOps Tools', items: ['Langfuse', 'LangSmith', 'LiteLLM', 'MLflow'], images: ['/images/Langfuse.webp', '/images/LangSmith.webp', '/images/LiteLLM.webp', '/images/MLflow.webp'] },
  { title: 'Workflow Automation', items: ['n8n', 'Zapier', 'Make', 'Webhooks'], images: ['/images/n8n.webp', '/images/Zapier.webp', '/images/Make.avif', '/images/Webhooks.png'] },
  { title: 'AI Integrations', items: ['WhatsApp Business API', 'Google Sheets', 'Google Drive', 'Gmail', 'REST APIs', 'JSON'], images: ['/images/WhatsApp%20Business%20API.webp', '/images/Google%20Sheets.jpeg', '/images/Google%20Drive.png', '/images/Gmail.webp', null, null] },
];

const processSteps = [
  { title: 'Discover', description: 'We audit your data sources, tools, and business goals to define the right AI strategy.', detail: 'Data source mapping · Use-case prioritisation · AI readiness' },
  { title: 'Design', description: 'We architect custom LLM pipelines, RAG systems, and agent workflows for your needs.', detail: 'RAG & LLM architecture · Prompt design · Security controls' },
  { title: 'Build', description: 'We develop and integrate AI assistants, agents, and automations into your existing stack.', detail: 'Assistant development · Workflow automation · Integrations' },
  { title: 'Deploy & scale', description: 'We launch, monitor, and continuously improve your AI systems as your business grows.', detail: 'Production deployment · Quality monitoring · Ongoing improvement' },
];

const principles = [
  { title: 'Grounded in your data', description: 'Connect approved knowledge sources and make answers easier to verify.' },
  { title: 'Connected to your tools', description: 'Fit the system into the platforms and processes your team already uses.' },
  { title: 'Designed with guardrails', description: 'Define permissions, escalation and review around the actual use case.' },
];

const opportunityStats = [
  { value: 100, suffix: '%', label: 'Answers cited to your own sources' },
  { value: 8, suffix: 'Weeks', label: 'From proof-of-concept to production' },
  { value: 24, suffix: '/7', label: 'Always-on, grounded AI assistance' },
  { value: 0, suffix: '', label: 'Customer data used to train third-party models' },
];

function splitWords(text: string) {
  return text.split(' ').map((word, index) => ({ word, index }));
}

function OpportunityWord({ word, index, progress, reducedMotion }: { word: string; index: number; progress: MotionValue<number>; reducedMotion: boolean }) {
  const revealAt = Math.min(0.52, 0.12 + index * 0.045);
  const y = useTransform(progress, [0, revealAt, 1], reducedMotion ? [0, 0, 0] : [34, 0, 0]);
  const opacity = useTransform(progress, [0, revealAt, 1], reducedMotion ? [1, 1, 1] : [0, 1, 1]);
  return <motion.span className="mr-[.25em] inline-block" style={{ y, opacity }}>{word}</motion.span>;
}

function OpportunityParagraph({ progress, reducedMotion }: { progress: MotionValue<number>; reducedMotion: boolean }) {
  const opacity = useTransform(progress, [0.38, 0.72, 1], reducedMotion ? [1, 1, 1] : [0, 1, 1]);
  const y = useTransform(progress, [0.38, 0.72, 1], reducedMotion ? [0, 0, 0] : [24, 0, 0]);
  return <motion.p style={{ opacity, y }} className="max-w-2xl border-l-2 border-manuscript-copper/50 pl-6 text-base leading-relaxed text-manuscript-inkSoft md:text-lg">Off-the-shelf chatbots hallucinate, generic copilots can’t see your private data, and rule-based automation breaks the moment reality changes. We design AI systems that read your proprietary data, cite their sources, and take real actions, with the guardrails an enterprise actually requires.</motion.p>;
}

function OpportunityStatCard({ stat, index, progress, reducedMotion }: { stat: (typeof opportunityStats)[number]; index: number; progress: MotionValue<number>; reducedMotion: boolean }) {
  const start = 0.45 + index * 0.08;
  const end = 0.78 + index * 0.055;
  const cardProgress = useTransform(progress, [start, end], [0, 1]);
  const count = useTransform(cardProgress, (amount) => Math.round(stat.value * amount));
  const y = useTransform(cardProgress, [0, 1], reducedMotion ? [0, 0] : [32, 0]);
  const opacity = useTransform(cardProgress, [0, 0.65, 1], reducedMotion ? [1, 1, 1] : [0, 0.8, 1]);

  return <motion.article style={{ y, opacity }} className="min-h-[150px] bg-manuscript-parchmentLight p-5 md:p-6"><p className="flex items-baseline text-4xl font-semibold tracking-[-.05em] text-manuscript-copper md:text-5xl"><motion.span>{reducedMotion ? stat.value : count}</motion.span><span>{stat.suffix === 'Weeks' ? ' Weeks' : stat.suffix}</span>{index === 0 && <span className="ml-1 text-manuscript-rust">↗</span>}</p><p className="mt-3 max-w-[200px] text-sm leading-relaxed text-manuscript-inkMuted">{stat.label}</p></motion.article>;
}

interface BurstCapabilityCardProps {
  item: (typeof capabilities)[number];
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function BurstCapabilityCard({ item, index, progress, reducedMotion }: BurstCapabilityCardProps) {
  const [desktopLayout, setDesktopLayout] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const updateLayout = () => setDesktopLayout(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener('change', updateLayout);
    return () => mediaQuery.removeEventListener('change', updateLayout);
  }, []);

  const sideCard = index !== 1;
  const startX = desktopLayout ? (index === 0 ? '100%' : index === 2 ? '-100%' : '0%') : index === 0 ? '8%' : index === 2 ? '-8%' : '0%';
  const x = useTransform(progress, [0, 1], [startX, '0%']);
  const y = useTransform(progress, [0, 1], [desktopLayout && sideCard ? -64 : 24, 0]);
  const rotate = useTransform(progress, [0, 1], [desktopLayout ? (index === 0 ? -8 : index === 2 ? 8 : 0) : index === 0 ? -2 : index === 2 ? 2 : 0, 0]);
  const scale = useTransform(progress, [0, 1], [desktopLayout ? 0.82 : 0.98, 1]);
  const opacity = useTransform(progress, [0, 0.4, 1], [1, 0.94, 1]);

  return (
    <motion.article
      style={reducedMotion ? undefined : { x, y, rotate, scale, opacity, zIndex: capabilities.length - index }}
      className={`group overflow-hidden rounded-2xl bg-manuscript-parchmentLight shadow-[0_12px_40px_rgba(29,42,36,.06)] ${item.className}`}
    >
      <div className="relative h-[225px] overflow-hidden bg-manuscript-parchmentWarm sm:h-[260px]">
        <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
        <span className="absolute left-4 top-4 rounded-full bg-manuscript-parchment px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-manuscript-inkSoft">{item.tag}</span>
        <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-manuscript-gold text-sm font-bold text-manuscript-ink">{item.key}</span>
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-manuscript-inkMuted">{item.description}</p>
        <div className="mt-6 h-px w-full bg-manuscript-walnut/20"><div className="h-px w-0 bg-manuscript-copper transition-all duration-300 group-hover:w-full" /></div>
      </div>
    </motion.article>
  );
}

export function AiSystemsPage({ service }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const capabilitiesRef = useRef<HTMLDivElement>(null);
  const opportunityRef = useRef<HTMLElement>(null);
  const { scrollYProgress: capabilitiesProgress } = useScroll({
    target: capabilitiesRef,
    offset: ['start 78%', 'start 42%'],
  });
  const { scrollYProgress: opportunityProgress } = useScroll({
    target: opportunityRef,
    offset: ['start 82%', 'start 38%'],
  });
  const [typedToolkitText, setTypedToolkitText] = useState('');
  const toolkitText = 'No one-size-fits-all.';

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedToolkitText(toolkitText);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedToolkitText(toolkitText.slice(0, index));
      if (index >= toolkitText.length) window.clearInterval(timer);
    }, 75);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);
  const description = 'AI systems, assistants and automations designed around your business data, workflows and security requirements.';
  const pageUrl = buildCanonical(`/services/${service.slug}`);
  return (
    <div className="min-h-screen overflow-hidden bg-manuscript-parchment text-manuscript-ink">
      <SEO title={`${service.title} | AINCURU`} description={description} keywords="AI systems, AI automation, AI agents, enterprise knowledge systems, RAG, LLM integration" url={pageUrl} jsonLd={[
        buildServiceSchema({ name: service.title, description, slug: service.slug }),
        buildBreadcrumbSchema([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Services', url: `${SITE_URL}/services` }, { name: service.title, url: pageUrl }]),
        buildFAQSchema(aiSystemsFaqs),
      ]} />
      <Header />
      <main>
        <section className="relative bg-manuscript-parchment px-5 pb-10 pt-28 sm:px-8 md:pb-16 md:pt-36">
          <div className="mx-auto max-w-[1360px]">
            <div className="grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
              <div className="relative z-10 pb-8 lg:pb-0">
                <p className="mb-5 text-xs font-bold uppercase tracking-[.22em] text-manuscript-copper">AI systems <span className="mx-2 text-manuscript-walnut/40">/</span> Intelligent automation</p>
                <motion.h1 initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="max-w-[720px] text-[clamp(3.2rem,7vw,7.3rem)] font-semibold leading-[.9] tracking-[-.065em]"><motion.span initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>Make AI work</motion.span><br/><motion.span className="inline-block text-manuscript-copper" initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}>for your world.</motion.span></motion.h1>
                <p className="mt-7 max-w-[590px] text-base leading-[1.8] text-manuscript-inkSoft md:text-lg">We design secure, practical AI systems for the way your business works. From knowledge assistants to custom agents and connected workflows, we help bring useful AI into your existing tools with clear controls and human oversight.</p>
                <div className="mt-8 flex flex-wrap items-center gap-3"><Link to="/services/ai-automation" className="group inline-flex items-center gap-3 rounded-full bg-manuscript-ink px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-manuscript-copper hover:shadow-lg">Explore AI & Automation <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">↗</span></Link><Link to="/company/case-studies" className="group relative inline-flex items-center gap-2 px-5 py-4 text-sm font-semibold text-manuscript-ink transition-colors hover:text-manuscript-copper">See case studies <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">↗</span><span aria-hidden="true" className="absolute bottom-3 left-5 right-5 h-px origin-left scale-x-0 bg-manuscript-copper transition-transform duration-300 group-hover:scale-x-100"/></Link></div>
                <div className="mt-12 flex max-w-[600px] items-center gap-4 border-t border-manuscript-walnut/20 pt-5 text-[10px] font-bold uppercase tracking-[.16em] text-manuscript-inkMuted sm:gap-7 sm:text-xs"><span><b className="mr-2 text-manuscript-copper">01</b>Understand</span><span className="h-px flex-1 bg-manuscript-walnut/20"/><span><b className="mr-2 text-manuscript-copper">02</b>Connect</span><span className="h-px flex-1 bg-manuscript-walnut/20"/><span><b className="mr-2 text-manuscript-copper">03</b>Improve</span></div>
              </div>
              <div className="relative min-h-[410px] sm:min-h-[520px] lg:min-h-[650px]">
                <motion.div initial={prefersReducedMotion ? false : { opacity: 0, x: 52 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-0 bottom-0 top-6 overflow-hidden rounded-[48%_48%_8px_8px] bg-manuscript-parchmentWarm sm:top-0"><motion.img src="/images/tech-girl.jpg" alt="Technology professional working with AI systems" fetchPriority="high" className="h-full w-full object-cover object-[72%_center]" animate={prefersReducedMotion ? undefined : { scale: [1, 1.035, 1], x: [0, -5, 0] }} transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}/><div className="absolute inset-0 bg-gradient-to-t from-manuscript-ink/65 via-transparent to-manuscript-ink/5"/></motion.div>
                <motion.div animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="absolute bottom-5 left-0 max-w-[260px] rounded-r-2xl bg-manuscript-gold p-5 sm:bottom-10 sm:left-[-28px] sm:max-w-[300px] sm:rounded-2xl"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-manuscript-inkSoft">Designed around your business</span><p className="mt-3 text-xl font-semibold leading-tight text-manuscript-ink sm:text-2xl">Less busywork.<br/>More room to think.</p></motion.div>
                <motion.div animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }} transition={{ duration: 7, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-3 top-8 rounded-full border border-white/65 bg-manuscript-parchment/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-manuscript-ink backdrop-blur sm:right-6 sm:top-12 sm:px-5 sm:py-3">Human-led · AI-powered</motion.div>
              </div>
            </div>
          </div>
        </section>


        <section className="bg-manuscript-parchment px-5 py-20 sm:px-8 md:py-28"><div className="mx-auto max-w-[1240px]"><div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-manuscript-copper">01 / What we make</p><motion.h2 initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.04em] md:text-6xl">Intelligence for<br className="hidden sm:block"/> real work.</motion.h2></div><p className="max-w-md text-sm leading-relaxed text-manuscript-inkMuted md:text-base">Start with a focused use case, then build the right AI capability around your people and existing systems.</p></div><div ref={capabilitiesRef} className="relative grid gap-5 md:grid-cols-3">{capabilities.map((item, index) => <BurstCapabilityCard key={item.title} item={item} index={index} progress={capabilitiesProgress} reducedMotion={Boolean(prefersReducedMotion)} />)}</div></div></section>

        <section ref={opportunityRef} className="bg-manuscript-parchmentWarm px-5 py-16 text-manuscript-ink sm:px-8 md:py-20"><div className="mx-auto max-w-[1240px]"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-manuscript-copper">02 / The opportunity</p><motion.h2 className="text-4xl font-semibold leading-[1.02] tracking-[-.04em] text-manuscript-ink md:text-5xl">{splitWords('Your knowledge should be usable, not just stored.').map(({ word, index }) => <OpportunityWord key={`${word}-${index}`} word={word} index={index} progress={opportunityProgress} reducedMotion={Boolean(prefersReducedMotion)} />)}</motion.h2></div><OpportunityParagraph progress={opportunityProgress} reducedMotion={Boolean(prefersReducedMotion)} /></div><div className="mx-auto mt-12 grid gap-px overflow-hidden rounded-2xl border border-manuscript-walnut/15 bg-manuscript-walnut/15 sm:grid-cols-2 lg:grid-cols-4">{opportunityStats.map((stat, index) => <OpportunityStatCard key={stat.label} stat={stat} index={index} progress={opportunityProgress} reducedMotion={Boolean(prefersReducedMotion)} />)}</div></div></section>

        <section className="bg-manuscript-parchment px-5 py-20 text-manuscript-ink sm:px-8 md:py-28"><div className="mx-auto max-w-[1240px]"><div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-manuscript-copper">03 / How we work</p><motion.h2 initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-.04em] md:text-6xl">From question to a system people can trust.</motion.h2></div><p className="max-w-sm text-sm leading-relaxed text-manuscript-inkMuted">A deliberate path from understanding the work to improving it in production.</p></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{processSteps.map((step, index) => <motion.article key={step.title} initial={prefersReducedMotion ? false : { opacity: 0, rotateY: -24, scale: 0.96 }} whileInView={prefersReducedMotion ? undefined : { opacity: 1, rotateY: 0, scale: 1 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }} style={prefersReducedMotion ? undefined : { transformPerspective: 900, transformOrigin: 'center center', backfaceVisibility: 'hidden' }} className={`relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border border-manuscript-walnut/15 p-6 md:p-7 ${index % 2 === 0 ? 'bg-manuscript-parchmentLight' : 'bg-manuscript-parchmentWarm'}`}><span className="absolute right-3 top-[-36px] text-[130px] font-semibold leading-none text-manuscript-walnut/[.06]">0{index + 1}</span><div className="relative"><span className="inline-flex rounded-full bg-manuscript-gold px-3 py-1 font-mono text-[10px] font-bold text-manuscript-ink">STEP 0{index + 1}</span><h3 className="mt-8 text-2xl font-semibold text-manuscript-ink">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-manuscript-inkSoft">{step.description}</p></div><p className="relative mt-8 border-t border-manuscript-walnut/20 pt-4 text-[11px] leading-relaxed text-manuscript-inkMuted">{step.detail}</p></motion.article>)}</div></div></section>

        <section className="bg-manuscript-parchmentLight px-5 py-20 sm:px-8 md:py-28"><div className="mx-auto max-w-[1240px]"><div className="mb-10"><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-manuscript-copper">04 / The toolkit</p><h2 className="text-4xl font-semibold leading-tight tracking-[-.04em] md:text-6xl">The right tools.<br/><span className="text-manuscript-copper">{typedToolkitText}</span>{!prefersReducedMotion && typedToolkitText.length < toolkitText.length && <span aria-hidden="true" className="ml-1 inline-block h-[.8em] w-[2px] translate-y-[.08em] animate-pulse bg-manuscript-copper"/>}</h2></div><div aria-label="AI and automation technology stack" className={`group/marquee relative overflow-hidden ${prefersReducedMotion ? 'overflow-x-auto' : ''}`}>
            <div className={`flex w-max ${prefersReducedMotion ? '' : 'animate-marquee group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]'}`}>
              {[0, ...(prefersReducedMotion ? [] : [1])].map((copy) => (
                <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 gap-4 pr-4">
                  {technologyGroups.map((group, groupIndex) => <article key={`${copy}-${group.title}`} className="w-[min(82vw,300px)] shrink-0 rounded-2xl border border-manuscript-walnut/20 bg-manuscript-parchmentWarm p-4 sm:w-[300px] sm:p-5"><h3 className="mb-5 rounded-full bg-manuscript-parchmentLight px-3 py-2 text-center text-sm font-semibold text-manuscript-ink">{group.title}</h3><div className="space-y-3">{group.items.map((item, index) => group.images?.[index] ? <div key={`${group.title}-${item}`} aria-label={copy === 0 ? item : undefined} title={copy === 0 ? item : undefined} className="flex min-h-[68px] items-center justify-center rounded-xl border border-manuscript-walnut/15 bg-manuscript-parchmentLight p-3"><img src={group.images[index]} alt={copy === 0 ? item : ''} loading="lazy" className="h-14 w-[min(100%,220px)] object-contain mix-blend-multiply sm:h-16"/></div> : null)}</div></article>)}
                </div>
              ))}
            </div>
          </div></div></section>

        <AnimatedSystemsFaq items={aiSystemsFaqs} reducedMotion={Boolean(prefersReducedMotion)} />
        <section className="bg-manuscript-parchment px-5 pb-20 sm:px-8 md:pb-28"><div className="mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-manuscript-walnut/15 bg-manuscript-parchmentWarm px-6 py-10 text-manuscript-ink sm:px-10 md:py-14"><div className="grid items-end gap-8 md:grid-cols-[1fr_auto]"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-manuscript-copper">Have an AI use case in mind?</p><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-.04em] text-manuscript-ink md:text-5xl">Start with the problem. We’ll help shape the right solution.</h2></div><motion.div initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }} whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, margin: '-32px' }} transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}><Link to="/contact" className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-manuscript-copper px-7 py-4 font-semibold text-white transition hover:bg-manuscript-rustDeep">Book a discovery call <span aria-hidden="true">↗</span></Link></motion.div></div></div></section>
      </main>
      <Footer />
    </div>
  );
}
