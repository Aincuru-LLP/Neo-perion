import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  Cloud,
  LayoutDashboard,
  Lightbulb,
  Loader2,
  Lock,
  Mail,
  MessageSquareText,
  Phone,
  RefreshCw,
  Rocket,
  Send,
  Smartphone,
  User,
  Video,
  Workflow,
} from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  service_required: z.string().min(1, 'Choose at least one thing you need'),
  message: z.string().min(10, 'Add a little more context (10+ characters)'),
});
type ContactFormValues = z.infer<typeof contactSchema>;

const SERVICES = [
  { value: 'AI Integration',    label: 'AI and automation', hint: 'Agents, RAG, workflow automation',  Icon: Bot },
  { value: 'Custom Web App',    label: 'Web application',   hint: 'Portals, dashboards, internal tools', Icon: LayoutDashboard },
  { value: 'Mobile App',        label: 'Mobile app',        hint: 'iOS and Android',                    Icon: Smartphone },
  { value: 'SaaS Architecture', label: 'SaaS platform',     hint: 'Multi-tenant and built to scale',    Icon: Cloud },
  { value: 'Other',             label: 'Something else',    hint: 'Tell us more in the next step',      Icon: Lightbulb },
];

const STARTERS = [
  { text: 'We want to automate a manual process. ',     Icon: Workflow },
  { text: 'We are building a new product from scratch. ', Icon: Rocket },
  { text: 'We have an existing app that needs rework. ',  Icon: RefreshCw },
];

const STEPS = [
  {
    num: '01',
    kicker: 'SCOPE',
    label: 'Services',
    stepTag: '01 / SCOPE',
    title: 'What can we help with?',
    help: 'Select everything that applies to your build.',
    Icon: Bot,
  },
  {
    num: '02',
    kicker: 'CONTEXT',
    label: 'Details',
    stepTag: '02 / CONTEXT',
    title: 'Tell us about the project',
    help: 'Your goals, challenges, and what you would like to build.',
    Icon: MessageSquareText,
  },
  {
    num: '03',
    kicker: 'HANDOFF',
    label: 'Contact',
    stepTag: '03 / HANDOFF',
    title: 'Where should we reply?',
    help: 'We only use these details to reply about this project.',
    Icon: User,
  },
];

const STEP_FIELDS: (keyof ContactFormValues)[][] = [
  ['service_required'],
  ['message'],
  ['name', 'email'],
];
const LAST = 2;

/* Warm Parchment Card Palette (Matched to Reference Screenshot) */
const CARD_SURFACE = '#EFE6D6';
const TAB_BAR_BG = '#E6DAC6';
const INNER_CARD_BG = '#F7F1E5';
const SELECTED_BG = '#E8D9C5';
const BORDER = '#D6C7B2';
const EDGE = '#C5B49C';
const BLACK = '#1E1812';
const BODY_INK = '#574A3C';
const RUST = '#A84A24';

const inputCls =
  'w-full rounded-xl border border-[#D6C7B2] bg-[#F7F1E5] py-3 pr-4 text-[15px] font-medium text-[#1E1812] ' +
  'placeholder:text-[#7D6E5D] transition focus:border-[#A84A24] focus:bg-[#FBF7F0] focus:outline-none focus:ring-2 focus:ring-[#A84A24]/15';

const ring =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFE6D6]';

function IconField({
  label,
  error,
  optional,
  Icon,
  children,
}: {
  label: string;
  error?: string;
  optional?: boolean;
  Icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline gap-2 text-[13.5px] font-bold" style={{ color: BLACK }}>
        {label}
        {optional && (
          <span className="text-[12px] font-semibold" style={{ color: RUST }}>
            optional
          </span>
        )}
      </span>
      <span className="relative block">
        <Icon
          size={17}
          aria-hidden
          className="pointer-events-none absolute left-3.5 top-[15px]"
          style={{ color: RUST }}
        />
        {children}
      </span>
      {error && (
        <span role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-red-700">
          <AlertCircle size={13} /> {error}
        </span>
      )}
    </label>
  );
}

export function ContactForm() {
  const reduce = !!useReducedMotion();
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const firstRender = useRef(true);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service_required: '', message: '' },
  });

  const message = watch('message') || '';
  const success = step > LAST;

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const toggleService = (value: string) => {
    const next = picked.includes(value)
      ? picked.filter((v) => v !== value)
      : [...picked, value];
    setPicked(next);
    setValue('service_required', next.join(', '), { shouldValidate: true });
  };

  const goNext = async () => {
    if (await trigger(STEP_FIELDS[step])) {
      setStep((s) => Math.min(s + 1, LAST));
    }
  };

  const applyStarter = (text: string) => {
    setValue('message', message ? `${message.trimEnd()} ${text}` : text, { shouldValidate: true });
    messageRef.current?.focus();
  };

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitting(true);
    setErrorMsg('');
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      company: data.company || null,
      project_type: data.service_required,
      message: data.message,
      source: 'contact',
    };
    try {
      const { error } = await supabase.functions.invoke('submit-lead', { body: payload });
      if (error) {
        const { error: dbError } = await supabase.from('leads').insert({ ...payload, status: 'new' });
        if (dbError) throw dbError;
      }
      setStep(LAST + 1);
    } catch {
      try {
        const existing = JSON.parse(localStorage.getItem('aincuru_leads_fallback') || '[]');
        existing.push({ ...payload, created_at: new Date().toISOString() });
        localStorage.setItem('aincuru_leads_fallback', JSON.stringify(existing));
      } catch {
        /* ignore */
      }
      setStep(LAST + 1);
    } finally {
      setSubmitting(false);
    }
  };

  const startOver = () => {
    reset({ service_required: '', message: '' });
    setPicked([]);
    setErrorMsg('');
    setStep(0);
  };

  const activeMeta = STEPS[Math.min(step, LAST)];
  const ActiveIcon = success ? CalendarCheck : activeMeta.Icon;
  const messageReg = register('message');

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (success) return;
        if (step < LAST) {
          goNext();
        } else {
          handleSubmit(onSubmit)(e);
        }
      }}
      className="w-full overflow-hidden rounded-[24px] border"
      style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
    >
      {/* ── TOP STEPPER TABS ── */}
      <nav
        aria-label="Form steps"
        className="grid grid-cols-3 divide-x border-b"
        style={{ backgroundColor: TAB_BAR_BG, borderColor: BORDER }}
      >
        {STEPS.map(({ num, kicker, label }, i) => {
          const isCurrent = !success && step === i;
          const isDone = success || step > i;
          const canClick = !success && i < step;

          return (
            <button
              key={num}
              type="button"
              disabled={!canClick}
              onClick={() => canClick && setStep(i)}
              className={`relative flex items-center gap-3 px-4 py-4 text-left transition-colors sm:px-6 ${
                canClick ? 'cursor-pointer hover:bg-[#EFE6D6]/70' : 'cursor-default'
              }`}
              style={{
                backgroundColor: isCurrent ? CARD_SURFACE : 'transparent',
              }}
            >
              {isCurrent && (
                <motion.span
                  layoutId="activeStepTopBar"
                  className="absolute left-0 right-0 top-0 h-[3.5px]"
                  style={{ backgroundColor: RUST }}
                />
              )}

              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[12.5px] font-bold transition-colors sm:h-9 sm:w-9 sm:rounded-xl sm:text-[13px]"
                style={{
                  backgroundColor: isCurrent || isDone ? RUST : INNER_CARD_BG,
                  color: isCurrent || isDone ? '#F7F1E5' : RUST,
                  border: isCurrent || isDone ? 'none' : `1px solid ${BORDER}`,
                }}
              >
                {isDone && !isCurrent ? <Check size={15} strokeWidth={3} /> : num}
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className="hidden text-[10px] font-bold uppercase tracking-[0.08em] sm:block"
                  style={{ color: RUST }}
                >
                  {kicker}
                </span>
                <span
                  className="block truncate text-[13px] font-bold sm:text-[14px]"
                  style={{ color: isCurrent ? RUST : BLACK }}
                >
                  {label}
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* ── MAIN WORKSPACE PANEL ── */}
      <div className="p-6 sm:p-8">
        {success ? (
          <div role="status">
            <div className="flex items-center gap-4">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#F7F1E5]"
                style={{ backgroundColor: RUST }}
              >
                <CalendarCheck size={24} />
              </span>
              <div>
                <span
                  className="block text-[11px] font-bold uppercase tracking-[0.08em]"
                  style={{ color: RUST }}
                >
                  CONFIRMED
                </span>
                <h3 className="text-[1.45rem] font-bold tracking-tight" style={{ color: BLACK }}>
                  Message received
                </h3>
              </div>
            </div>

            <p className="mt-3 text-[14.5px] font-medium" style={{ color: BODY_INK }}>
              Here is what happens next with your inquiry:
            </p>

            <ol className="mt-5 space-y-3">
              {[
                {
                  when: 'Today',
                  what: 'We read your message and assign the right technical lead.',
                  Icon: Mail,
                },
                {
                  when: 'Within 24 hours',
                  what: 'You get a personal reply with initial questions or a proposed approach.',
                  Icon: Send,
                },
                {
                  when: 'This week',
                  what: 'We can hold a free 30-minute video call to scope the work.',
                  Icon: Video,
                },
              ].map(({ when, what, Icon }) => (
                <li
                  key={when}
                  className="flex items-start gap-3.5 rounded-2xl border p-4"
                  style={{ borderColor: BORDER, backgroundColor: INNER_CARD_BG }}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: CARD_SURFACE, color: RUST, border: `1px solid ${BORDER}` }}
                  >
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-[14px] font-bold" style={{ color: RUST }}>
                      {when}
                    </span>
                    <span className="mt-0.5 block text-[13.5px] font-medium" style={{ color: BLACK }}>
                      {what}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-7 border-t pt-5" style={{ borderColor: BORDER }}>
              <button
                type="button"
                onClick={startOver}
                className={`text-[14px] font-bold underline underline-offset-4 hover:opacity-80 ${ring}`}
                style={{ color: RUST }}
              >
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER, color: RUST }}
              >
                <ActiveIcon size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <span
                  className="block text-[11px] font-bold uppercase tracking-[0.08em]"
                  style={{ color: RUST }}
                >
                  {activeMeta.stepTag}
                </span>
                <h3
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-0.5 text-[1.35rem] font-bold leading-snug tracking-tight outline-none sm:text-[1.55rem]"
                  style={{ color: BLACK }}
                >
                  {activeMeta.title}
                </h3>
              </div>
            </div>

            <p className="mt-2.5 text-[14px] font-medium" style={{ color: BODY_INK }}>
              {activeMeta.help}
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50/90 p-3.5 text-[13.5px] text-red-800"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" /> {errorMsg}
              </div>
            )}

            <input type="hidden" {...register('service_required')} />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="mt-6"
              >
                {/* STEP 1: SERVICES (Warm Parchment Row Cards with Left Rust Accent Bar) */}
                {step === 0 && (
                  <fieldset>
                    <legend className="sr-only">What can we help with?</legend>
                    <div className="space-y-2.5">
                      {SERVICES.map(({ value, label, hint, Icon }) => {
                        const on = picked.includes(value);
                        return (
                          <label
                            key={value}
                            className="relative flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 transition-all hover:border-[#A84A24]/60 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#A84A24]/40"
                            style={{
                              borderColor: on ? RUST : BORDER,
                              backgroundColor: on ? SELECTED_BG : INNER_CARD_BG,
                            }}
                          >
                            {on && (
                              <span
                                aria-hidden
                                className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full"
                                style={{ backgroundColor: RUST }}
                              />
                            )}
                            <input
                              type="checkbox"
                              checked={on}
                              onChange={() => toggleService(value)}
                              className="peer sr-only"
                            />
                            <span
                              aria-hidden
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                              style={{
                                backgroundColor: on ? RUST : CARD_SURFACE,
                                color: on ? '#F7F1E5' : RUST,
                                border: on ? 'none' : `1px solid ${BORDER}`,
                              }}
                            >
                              <Icon size={20} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span
                                className="block text-[14.5px] font-bold leading-tight"
                                style={{ color: on ? RUST : BLACK }}
                              >
                                {label}
                              </span>
                              <span
                                className="mt-0.5 block text-[13px] font-medium leading-snug"
                                style={{ color: BODY_INK }}
                              >
                                {hint}
                              </span>
                            </span>
                            <span
                              aria-hidden
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition"
                              style={{
                                borderColor: on ? RUST : EDGE,
                                backgroundColor: on ? RUST : CARD_SURFACE,
                                color: '#F7F1E5',
                              }}
                            >
                              {on && <Check size={11} strokeWidth={3.5} />}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.service_required && (
                      <p
                        role="alert"
                        className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-red-700"
                      >
                        <AlertCircle size={14} /> {errors.service_required.message}
                      </p>
                    )}
                  </fieldset>
                )}

                {/* STEP 2: DETAILS */}
                {step === 1 && (
                  <div className="space-y-5">
                    <IconField
                      label="Project details"
                      Icon={MessageSquareText}
                      error={errors.message?.message}
                    >
                      <textarea
                        {...messageReg}
                        ref={(el) => {
                          messageReg.ref(el);
                          messageRef.current = el;
                        }}
                        rows={5}
                        className={`${inputCls} resize-none pl-11 leading-relaxed`}
                        placeholder="Tell us your goals, challenges, and what you'd like to build…"
                      />
                    </IconField>

                    <div
                      className="rounded-2xl border p-4"
                      style={{ backgroundColor: INNER_CARD_BG, borderColor: BORDER }}
                    >
                      <p className="mb-2.5 text-[12.5px] font-bold" style={{ color: RUST }}>
                        Quick prompts — tap to insert:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {STARTERS.map(({ text, Icon }) => (
                          <button
                            key={text}
                            type="button"
                            onClick={() => applyStarter(text)}
                            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-[13px] font-semibold transition hover:border-[#A84A24] hover:text-[#A84A24] ${ring}`}
                            style={{ backgroundColor: CARD_SURFACE, borderColor: BORDER, color: BLACK }}
                          >
                            <Icon size={14} className="shrink-0" style={{ color: RUST }} />
                            {text.trim()}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: CONTACT */}
                {step === 2 && (
                  <div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <IconField label="Full name" Icon={User} error={errors.name?.message}>
                        <input
                          {...register('name')}
                          autoComplete="name"
                          placeholder="Jane Doe"
                          className={`${inputCls} pl-11`}
                        />
                      </IconField>
                      <IconField label="Work email" Icon={Mail} error={errors.email?.message}>
                        <input
                          {...register('email')}
                          type="email"
                          autoComplete="email"
                          placeholder="jane@company.com"
                          className={`${inputCls} pl-11`}
                        />
                      </IconField>
                      <IconField label="Company" Icon={Building2} optional>
                        <input
                          {...register('company')}
                          autoComplete="organization"
                          placeholder="Acme Corp"
                          className={`${inputCls} pl-11`}
                        />
                      </IconField>
                      <IconField label="Phone" Icon={Phone} optional>
                        <input
                          {...register('phone')}
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                          className={`${inputCls} pl-11`}
                        />
                      </IconField>
                    </div>
                    <p className="mt-4 flex items-center gap-1.5 text-[12.5px] font-semibold" style={{ color: BODY_INK }}>
                      <Lock size={13} className="shrink-0" style={{ color: RUST }} />
                      We reply within 24 hours. Your details are never shared.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* ── FOOTER ── */}
            <div
              className="mt-8 flex items-center justify-between border-t pt-5"
              style={{ borderColor: BORDER }}
            >
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {STEPS.map((_, idx) => {
                  const active = idx === step;
                  return (
                    <span
                      key={idx}
                      className="h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: active ? '24px' : '6px',
                        backgroundColor: active ? RUST : EDGE,
                      }}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-4">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[14px] font-bold transition hover:opacity-75 ${ring}`}
                    style={{ color: BODY_INK }}
                  >
                    <ArrowLeft size={15} /> Back
                  </button>
                )}

                {step < LAST ? (
                  <button
                    type="submit"
                    className={`group inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[14.5px] font-bold transition hover:opacity-80 ${ring}`}
                    style={{ color: RUST }}
                  >
                    Next Step
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[14.5px] font-semibold text-[#F7F1E5] shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 ${ring}`}
                    style={{ backgroundColor: RUST }}
                  >
                    {submitting ? 'Sending…' : 'Send Message'}
                    {submitting ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Send size={15} />
                    )}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </form>
  );
}