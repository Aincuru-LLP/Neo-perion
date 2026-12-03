import { useId } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ServiceData } from '@/data/servicesData';
import './ProductCapabilities.css';

const treatments: Record<string, { art: string; detail: string }> = {
  'MVP Development': { art: 'rocket', detail: 'Start with one essential workflow. Prototype it, test it with early users, and use their feedback to shape the first release.' },
  'SaaS Platforms': { art: 'cloud', detail: 'Give each customer a dedicated workspace with tenant isolation, role-based access, and shared infrastructure that scales with demand.' },
  'Product Engineering': { art: 'gear', detail: 'Bring architecture, implementation, testing, and deployment into one delivery cycle, with monitoring and iteration after launch.' },
};

// One continuous silhouette keeps the gear teeth and their extruded edges aligned.
const gearOutline = Array.from({ length: 8 }, (_, tooth) =>
  [[0, 23], [5, 23], [8, 29], [22, 29], [25, 23]].map(([offset, radius]) => {
    const angle = (tooth * 45 + offset) * Math.PI / 180;
    return [60 + radius * Math.cos(angle), 83 + radius * Math.sin(angle)].join(',');
  }).join(' L')
).join(' L');
const gear = 'M' + gearOutline + 'Z M71,83a11,11 0 1,0 -22,0a11,11 0 1,0 22,0Z';

function CornerArt({ kind }: { kind: string }) {
  const id = useId().replace(/:/g, '');
  const paint = (name: string) => 'url(#' + id + name + ')';
  return <svg className="pc-art" aria-hidden="true" viewBox="0 0 100 120">
    <defs>
      <linearGradient id={id+'clay'} x2=".85" y2="1"><stop stopColor="#f6b08b"/><stop offset=".42" stopColor="#d97547"/><stop offset=".82" stopColor="#b74e26"/><stop offset="1" stopColor="#df845c"/></linearGradient>
      <linearGradient id={id+'paper'} x2="1" y2=".35"><stop stopColor="#e8b99a"/><stop offset=".38" stopColor="#fffaf1"/><stop offset=".72" stopColor="#f7e4d0"/><stop offset="1" stopColor="#d39a76"/></linearGradient>
      <radialGradient id={id+'puff'} cx=".31" cy=".17" r=".95"><stop stopColor="#fffaf2"/><stop offset=".57" stopColor="#f6e5d3"/><stop offset="1" stopColor="#e1bda1"/></radialGradient>
      <linearGradient id={id+'plume'} x2="0" y2="1"><stop stopColor="#ffb66d"/><stop offset=".45" stopColor="#ffefd6"/><stop offset="1" stopColor="#fff9ef"/></linearGradient>
    </defs>
    {kind === 'rocket' && <g transform="translate(62 52) rotate(25)">
      <path d="M-4 9 Q-3 34 -14 59 L12 58 Q2 27 4 9Z" fill={paint('plume')}/>
      <g style={{filter:'drop-shadow(1px 3px 2px #95583544)'}}>
        <path d="M-6-8 Q-17-2-16 14 L-6 7 M6-8 Q17-2 16 14 L6 7" fill={paint('clay')}/>
        <path d="M0-32 Q13-15 7 9 Q0 13-7 9 Q-13-15 0-32Z" fill={paint('paper')}/>
        <path d="M0-32 Q5-26 7-20 Q0-17-7-20Z" fill={paint('clay')}/>
        <circle cy="-10" r="4.4" fill="#e6eff0" stroke="#bf724c" strokeWidth="1.5"/>
        <path d="M-5 10h10l-1 3h-8Z" fill="#a95130"/>
      </g>
    </g>}
    {kind !== 'gear' && <g transform={kind === 'rocket' ? 'translate(-32 9) scale(.94)' : 'translate(9 5)'}>
      <circle cx="96" cy="96" r="28" fill={paint('puff')}/><circle cx="67" cy="107" r="23" fill={paint('puff')}/>
      <circle cx="44" cy="120" r="20" fill={paint('puff')}/><circle cx="87" cy="123" r="23" fill={paint('puff')}/>
    </g>}
    {kind === 'gear' && <g transform="rotate(-16 60 83)" fillRule="evenodd" strokeLinejoin="round" style={{filter:'drop-shadow(1px 4px 2px #95583544)'}}>
      <path d={gear} transform="translate(2 3)" fill="#a4512d" stroke="#a4512d" strokeWidth="2.5"/>
      <path d={gear} fill={paint('clay')} stroke="#d58054" strokeWidth="2.5"/>
    </g>}
  </svg>;
}

export function ProductCapabilities({ solutions, icons }: { solutions: NonNullable<ServiceData['solutions']>; icons: Record<string, string> }) {
  return <section className="product-capabilities" aria-labelledby="product-capabilities-heading">
    <div className="pc-inner">
      <header className="pc-heading">
        <p className="pc-label">Our capabilities</p>
        <h2 id="product-capabilities-heading">What we <span>build<svg aria-hidden="true" viewBox="0 0 80 80"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path strokeWidth="2.4" d="m8 19 2-13m5 22 17-17m-8 25 16-2"/><path strokeWidth="1.2" d="M73 46q5 31-51 29m9-7-10 7 10 5"/></g></svg></span></h2>
        <p>Turn ideas into scalable, real-world solutions.</p>
      </header>
      <div className="pc-grid">{solutions.map((s, i) => <article className="pc-card" key={s.title}>
        <div className="pc-top"><img src={icons[s.title]} alt="" width="60" height="60"/><span aria-hidden="true">{String(i + 1).padStart(2,'0')}</span></div>
        <h3>{s.title}</h3><p>{s.valueLine}</p>
        {treatments[s.title] && <>
          <CornerArt kind={treatments[s.title].art}/>
          <details><summary aria-label={'Learn more about ' + s.title}>Learn more <ArrowRight aria-hidden="true"/></summary><p>{treatments[s.title].detail}</p></details>
        </>}
      </article>)}</div>
    </div>
  </section>;
}
