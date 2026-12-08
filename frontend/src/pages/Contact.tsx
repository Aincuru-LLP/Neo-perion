import React from 'react';

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { CalendlyEmbed } from "@/components/contact/CalendlyEmbed";
import { LocationMap } from "@/components/contact/LocationMap";
import { MobileGate, MobileShell } from "@/components/mobile";
import { SEO } from "@/components/SEO";
import { seoConfig } from "@/lib/seoConfig";

const CALL_TAGS = ['30 minutes', 'Video call', 'Free, no obligation'];

function OrDivider() {
  return (
    <div className="flex items-center gap-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-manuscript-inkSoft lg:flex-col lg:self-stretch lg:py-0">
      <span className="h-px flex-1 bg-manuscript-walnut/20 lg:h-auto lg:w-px" />
      <span>Or</span>
      <span className="h-px flex-1 bg-manuscript-walnut/20 lg:h-auto lg:w-px" />
    </div>
  );
}

export default function Contact() {
  return (
    <MobileGate mobileOnly fallback={
      <div className="manuscript-root min-h-screen">
        <SEO {...seoConfig.contact} />
        <Header />

        <main className="parchment-surface pb-28">
          <ContactHero theme="light" />

          {/* Two panels */}
          <div className="max-w-7xl mx-auto px-8 lg:px-16 mt-16">
            <div className="grid lg:grid-cols-[1fr_auto_1fr] items-start gap-10 lg:gap-8">

              {/* LEFT: send a message (id lets the booking card's button jump here) */}
              <section id="contact-form" className="scroll-mt-28" aria-labelledby="contact-message-title">
                <div className="mb-8">
                  <span className="chapter-eyebrow">Send a message</span>
                  <h2 id="contact-message-title" className="mt-3 heading-manuscript text-[1.75rem] text-manuscript-ink">
                    Tell us about your project
                  </h2>
                  <p className="mt-2.5 text-[15px] text-manuscript-inkSoft leading-relaxed">
                    Three quick steps. We reply within 24 hours.
                  </p>
                </div>
                <ContactForm />
              </section>

              {/* OR divider: vertical on desktop, horizontal on tablet */}
              <OrDivider />

              {/* RIGHT: book a call */}
              <section aria-labelledby="contact-call-title">
                <div className="mb-8">
                  <span className="chapter-eyebrow">Book a call</span>
                  <h2 id="contact-call-title" className="mt-3 heading-manuscript text-[1.75rem] text-manuscript-ink">
                    Book a discovery call
                  </h2>
                  <p className="mt-2.5 text-[15px] text-manuscript-inkSoft leading-relaxed">
                    A free 30-minute session with our product architects. No pitch, just honest advice about your project.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 mb-7">
                  {CALL_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-manuscript-walnut/25 text-[13px] text-manuscript-ink font-manuscriptBody font-medium bg-manuscript-parchmentLight"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-manuscript-copper shrink-0" />
                      {tag}
                    </span>
                  ))}
                </div>

                <CalendlyEmbed formHref="#contact-form" />
              </section>
            </div>

            {/* Contact details: full width */}
            <div className="mt-20 pt-12 border-t border-manuscript-walnut/15">
              <h2 className="heading-manuscript text-[1.4rem] text-manuscript-ink mb-8">Prefer to reach us directly?</h2>
              <LocationMap />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    }>
      {/* Mobile layout */}
      <MobileShell nav="bottom" showFooter bgClass="bg-manuscript-parchment">
        <div className="w-full pb-8 bg-manuscript-parchment">
          <ContactHero theme="light" />
          <div className="px-5 pt-10">
            <div id="contact-form" className="scroll-mt-24">
              <h2 className="text-2xl font-black text-manuscript-ink tracking-tight mb-1.5">Tell us about your project</h2>
              <p className="text-[14px] text-manuscript-inkSoft leading-relaxed mb-6">Three quick steps. We reply within 24 hours.</p>
              <ContactForm />
            </div>

            <div className="my-12">
              <OrDivider />
            </div>

            <h2 className="text-2xl font-black text-manuscript-ink tracking-tight mb-2">Book a discovery call</h2>
            <p className="text-[14px] text-manuscript-inkSoft leading-relaxed mb-6">Free 30-minute session with our product architects.</p>
            <CalendlyEmbed formHref="#contact-form" />

            <div className="mt-12 pt-10 border-t border-manuscript-walnut/15">
              <h2 className="text-xl font-black text-manuscript-ink tracking-tight mb-6">Prefer to reach us directly?</h2>
              <LocationMap />
            </div>
          </div>
        </div>
      </MobileShell>
    </MobileGate>
  );
}