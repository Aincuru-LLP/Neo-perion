import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Box, Map, MessagesSquare, Plus } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { productAreaPath, productProcess, type ProductCategory } from '@/data/servicesData';
import { SEO } from '@/components/SEO';
import { StageVisual } from './StageVisual';
import { ProductLayout, clayImage } from './ProductLayout';
import { buildFAQSchema } from '@/lib/seo';
import './ProductCategoryPage.css';

gsap.registerPlugin(ScrollTrigger);


export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .15 }} transition={{ duration: .5 }}>{children}</motion.div>;
}

function ProductHero({ page }: { page: ProductCategory }) {
  const Icon = page.icon;
  const reduced = useReducedMotion();
  return <section className="strategy-hero strategy-wrap">
    <div><p className="strategy-label"><Icon size={18} aria-hidden/><Link to={productAreaPath}>Product Development</Link> / {page.title}</p>
      <h1 aria-label={page.heroHeadline}>{page.heroHeadline.split(' ').map((word,i) =>
        <span key={i} aria-hidden="true"><motion.span initial={reduced ? false : {y:'105%'}} animate={{y:0}}
          transition={{duration:.55,delay:reduced ? 0 : i*.045}}>{word}</motion.span>{' '}</span>)}</h1>
      <p className="strategy-lede">{page.heroSubtext}</p>
      <Link className="strategy-button" to="/contact">{page.ctaText}<ArrowUpRight size={17}/></Link>
    </div><div className="product-art"><img src={clayImage(page.slug)} alt=""/><StageVisual stage={page.stage}/></div>
  </section>;
}

function ProblemBlock({ problem }: { problem: ProductCategory['problem'] }) {
  const cloudClip = useId();
  return <section className="strategy-problem strategy-wrap">
    <div><p className="strategy-label">Problem</p><h2>{problem.headline}</h2><p>{problem.body}</p></div>
    <div className="product-problem-art" role="img"
      aria-label="A person studies loose puzzle pieces and imagines the solved cube in a floating thought bubble.">
      <img src={clayImage('problem-backdrop')} width="800" height="600" alt="" loading="lazy"/>
      <svg className="product-thought-cloud" viewBox="0 0 800 600" aria-hidden="true">
        <defs>
          <clipPath id={cloudClip}>
            <path d="M404 179 C380 153 388 110 433 99 C437 62 473 31 517 49
              C541 3 615 4 638 51 C684 35 729 80 714 125
              C756 146 755 194 717 213 C724 251 690 283 646 274
              C624 313 569 318 532 290 C493 304 459 287 450 255
              C406 254 380 218 404 179Z"/>
          </clipPath>
        </defs>
        <image href={clayImage('problem')} width="800" height="600" clipPath={'url(#' + cloudClip + ')'}/>
      </svg>
    </div>
  </section>;
}

function CapabilityCard({ item }: { item: ProductCategory['solutions'][number] }) {
  const Icon = item.icon;
  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--rx', (0.5-y)*5+'deg');
    el.style.setProperty('--ry', (x-.5)*5+'deg');
    el.style.setProperty('--gx', x*100+'%');
    el.style.setProperty('--gy', y*100+'%');
  }
  return <article className="strategy-card" onPointerMove={tilt} onPointerLeave={e=>{
    e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry');
  }}><Icon size={26} strokeWidth={1.5} aria-hidden/><h3>{item.title}</h3><p>{item.valueLine}</p></article>;
}

function ExampleStrip({ copy }: { copy: string }) {
  const reduced = useReducedMotion();
  return <section className="strategy-example strategy-wrap">
    <div><h2 className="strategy-label">Illustrative</h2><p>{copy}</p></div>
    <svg viewBox="0 0 250 80" aria-hidden="true">
      <motion.path d="M32 40C68 40 83 19 122 38S181 58 218 40" stroke="#e7ad88" strokeWidth="2" fill="none"
        initial={reduced ? false : {pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1.25}}/>
      {[MessagesSquare,Map,Box].map((Icon,i)=><g key={i} transform={'translate('+(12+i*89)+' 17)'}><rect width="46" height="46" rx="12" fill="#4a352a" stroke="#a67856"/><Icon x="12" y="12" size="22" color="#ffe2c4"/></g>)}
    </svg>
  </section>;
}

function ProcessTimeline() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)', () => {
      const lane = track.current!;
      const distance = () => lane.scrollWidth - lane.clientWidth;
      gsap.to(lane, {x:()=>-distance(),ease:'none',scrollTrigger:{
        trigger:section.current,start:'top 15%',end:()=>'+='+distance(),pin:true,scrub:true,invalidateOnRefresh:true,
      }});
      document.fonts.ready.then(()=>{if(section.current) ScrollTrigger.refresh();});
    });
    return () => media.revert();
  },[]);
  return <section className="strategy-process strategy-wrap" ref={section}><h2>How we work</h2>
    <div className="strategy-lane"><ol ref={track}>{productProcess.map(step=><li key={step.step}>
      <span>{step.step}</span><h3>{step.title}</h3><p>{step.description}</p>
    </li>)}</ol></div>
  </section>;
}

function FaqAccordion({ items }: { items: ProductCategory['faqs'] }) {
  const [open,setOpen] = useState<number | null>(null);
  const prefix = useId();
  return <section className="strategy-faq strategy-wrap"><h2>FAQs</h2><div>
    {items.map((faq,i)=><article key={faq.question}><h3><button type="button" aria-controls={prefix+i} aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>
      {faq.question}<Plus size={18} aria-hidden/></button></h3>
      <div className="strategy-answer" id={prefix+i} aria-hidden={open!==i} data-open={open===i}><div><p>{faq.answer}</p></div></div>
    </article>)}</div></section>;
}

function CtaBand({ label }: { label: string }) {
  return <section className="strategy-cta strategy-wrap"><Link to="/contact" onPointerMove={e=>{
    if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const box=e.currentTarget.getBoundingClientRect();
    const x=(e.clientX-box.left-box.width/2)*.09;
    const y=(e.clientY-box.top-box.height/2)*.12;
    e.currentTarget.style.transform='translate('+x+'px,'+y+'px)';
  }} onPointerLeave={e=>{e.currentTarget.style.transform='';}}>{label}<ArrowUpRight size={24}/></Link></section>;
}

export default function ServicePageTemplate({ page, canonicalPath }: { page: ProductCategory; canonicalPath: string }) {
  const main = <main className="strategy-page" data-stage={page.stage}>
    <SEO title={page.title} description={page.heroSubtext} url={canonicalPath} jsonLd={buildFAQSchema(page.faqs)}/>
    <ProductHero page={page}/><ProblemBlock problem={page.problem}/>
    <section className="strategy-capabilities strategy-wrap"><h2>What we build</h2>
      <div className="strategy-grid">{page.solutions.map(item=><Reveal key={item.title}><CapabilityCard item={item}/></Reveal>)}</div>
    </section>
    <ExampleStrip copy={page.caseStudy}/><ProcessTimeline/><FaqAccordion items={page.faqs}/><CtaBand label={page.ctaText}/>
  </main>;
  return <ProductLayout>{main}</ProductLayout>;
}
