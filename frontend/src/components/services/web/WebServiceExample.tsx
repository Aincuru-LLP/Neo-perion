import type { WebCategory } from '@/data/servicesData';
import { ClayImage } from './WebServiceHero';

export function WebServiceProblem({ service }: { service: WebCategory }) {
  return <section className="ws-editorial">
    <div><p className="ws-eyebrow">Problem</p>
      <h2>{service.problem.headline}</h2><p>{service.problem.body}</p></div>
    <ClayImage name="problem" alt="A clay team traces tangled connections between disorganised website panels." />
  </section>;
}

export function WebServiceExample({ service }: { service: WebCategory }) {
  return <section className="ws-editorial ws-example">
    <ClayImage name={service.slug} alt={service.imageAlt} />
    <div><h2 className="ws-eyebrow">Illustrative example</h2>
      <p className="ws-scenario">{service.caseStudy.solution}</p></div>
  </section>;
}
