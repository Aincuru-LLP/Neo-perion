import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import type { ServiceData } from "@/data/servicesData";

/** Accordion FAQ + FAQPage JSON-LD for SEO. Renders nothing without faqs. */
export function ServiceFaqSection({ service }: { service: Pick<ServiceData, 'faqs'> }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefix = useId();
  const reducedMotion = useReducedMotion();
  if (!service.faqs || service.faqs.length === 0) return null;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section aria-labelledby={prefix + '-heading'} className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="container mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 id={prefix + '-heading'} className="font-manuscript text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-manuscript-ink">
            Frequently asked questions
          </h2>
        </div>
        <div className="space-y-4">
          {service.faqs.map((faq, idx) => {
            const open = openIndex === idx;
            const questionId = prefix + '-question-' + idx;
            const panelId = prefix + '-answer-' + idx;
            const Indicator = open ? Minus : Plus;
            return (
              <div key={faq.question} className="rounded-xl border border-manuscriptAlpha-ink-20 bg-manuscript-parchmentLight">
                <h3>
                  <button
                    id={questionId} type="button" aria-controls={panelId} aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : idx)}
                    className="flex w-full items-center justify-between rounded-xl px-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-manuscript-walnut"
                  >
                    <span className="pr-6 font-bold text-manuscript-ink">{faq.question}</span>
                    <Indicator aria-hidden="true" className="size-5 shrink-0 text-manuscript-copper" />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={questionId} aria-hidden={!open}>
                  <motion.div
                    initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.18 }}
                    className="overflow-hidden"
                  ><p className="border-t border-manuscriptAlpha-ink-10 px-6 pb-5 pt-4 leading-relaxed text-manuscript-inkSoft">{faq.answer}</p></motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
