'use client';

import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormValues,
} from '@/lib/contact-validation';
import { SITE_INFO } from '@/lib/innobox-data';
import Reveal from '@/components/Reveal';

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; message: string }
  | { kind: 'unconfigured'; message: string; mailtoHref: string }
  | { kind: 'error'; message: string; mailtoHref?: string };

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  organization: '',
  subject: '',
  message: '',
};

interface ContactSectionProps {
  compactHeading?: boolean;
}

export default function ContactSection({ compactHeading = false }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.kind === 'error' || submitState.kind === 'unconfigured') {
      setSubmitState({ kind: 'idle' });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitState({ kind: 'idle' });
      return;
    }

    setErrors({});
    setSubmitState({ kind: 'submitting' });

    const mailtoHref = buildMailtoHref(SITE_INFO.email, validation.sanitized);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...validation.sanitized,
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        delivered?: boolean;
        configured?: boolean;
        message?: string;
        errors?: Partial<Record<keyof ContactFormValues, string>>;
      } | null;

      if (response.ok && data?.delivered) {
        setSubmitState({
          kind: 'success',
          message:
            data.message ??
            'Thank you. Your enquiry has been delivered to contact@innobox.co.uk.',
        });
        setValues(INITIAL_VALUES);
        setHoneypot('');
        return;
      }

      if (response.status === 422 && data?.errors) {
        setErrors(data.errors);
        setSubmitState({ kind: 'idle' });
        return;
      }

      if (response.status === 503 && data?.configured === false) {
        setSubmitState({
          kind: 'unconfigured',
          message:
            data.message ??
            'Automated email sending is not yet configured on this environment. You can send your validated enquiry directly via email below.',
          mailtoHref,
        });
        return;
      }

      setSubmitState({
        kind: 'error',
        message:
          data?.message ??
          'We could not send your enquiry right now. Please try emailing contact@innobox.co.uk directly.',
        mailtoHref,
      });
    } catch {
      setSubmitState({
        kind: 'error',
        message:
          'Unable to reach the server. Please check your connection or email contact@innobox.co.uk directly.',
        mailtoHref,
      });
    }
  };

  const handleCopySummary = async () => {
    const summary = [
      `To: ${SITE_INFO.email}`,
      `Subject: [InnoBox Enquiry] ${values.subject.trim()}`,
      `From: ${values.name.trim()} <${values.email.trim()}>`,
      values.organization.trim() ? `Organisation: ${values.organization.trim()}` : null,
      '',
      values.message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-[15px] text-white placeholder:text-[#777777] transition-colors duration-200 focus:border-[#3478E5] focus:outline-none focus:ring-1 focus:ring-[#3478E5]';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`scroll-mt-20 border-t border-white/10 bg-[#0A0A0A] ${
        compactHeading ? 'py-14 lg:py-20' : 'py-20 lg:py-32'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: verified contact details */}
          <div className="lg:col-span-5">
            <Reveal>
              {compactHeading ? (
                <>
                  <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                    Direct Channels
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-4 text-[clamp(1.75rem,2.8vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white text-balance"
                  >
                    Speak directly with our research team.
                  </h2>
                </>
              ) : (
                <>
                  <p className="font-mono text-[12px] tracking-[0.08em] text-[#3478E5]">
                    Get in Touch
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-5 text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white text-balance"
                  >
                    Let&apos;s Build Something Meaningful.
                  </h2>
                </>
              )}
              <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.68] text-[#B8B8B8]">
                Whether you are scoping an early exploratory session, academic
                collaboration, or full impact assessment, share a brief note and
                our team will respond directly.
              </p>

              <div className="mt-12 divide-y divide-white/12 border-y border-white/12">
                <div className="flex items-start gap-4 py-6">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#3478E5]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] tracking-[0.04em] text-[#8A8A8A]">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="group mt-1 inline-flex items-center gap-1.5 text-[16px] font-medium text-white transition-colors hover:text-[#4B8CF0]"
                    >
                      <span>{SITE_INFO.email}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#8A8A8A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4B8CF0]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#3478E5]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] tracking-[0.04em] text-[#8A8A8A]">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-[16px] font-medium tabular-nums text-white">
                      {SITE_INFO.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#3478E5]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] tracking-[0.04em] text-[#8A8A8A]">
                      Registered Office
                    </p>
                    <address className="mt-1 max-w-[34ch] text-[15px] leading-[1.6] not-italic text-[#D4D4D4]">
                      {SITE_INFO.registeredOffice}
                    </address>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: validated enquiry form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Project enquiry form"
                className="border border-white/12 bg-[#111111] p-6 sm:p-10 lg:p-12"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[13px] font-medium text-[#D4D4D4]"
                    >
                      Name <span className="text-[#3478E5]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your full name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`${inputBase} ${errors.name ? 'border-red-400/70' : ''}`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-2 text-[13px] text-red-300"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-[13px] font-medium text-[#D4D4D4]"
                    >
                      Email <span className="text-[#3478E5]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@organisation.co.uk"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`${inputBase} ${errors.email ? 'border-red-400/70' : ''}`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-2 text-[13px] text-red-300"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-organization"
                      className="mb-2 block text-[13px] font-medium text-[#D4D4D4]"
                    >
                      Organisation
                    </label>
                    <input
                      id="contact-organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      placeholder="University, lab, or company"
                      value={values.organization}
                      onChange={(e) => handleChange('organization', e.target.value)}
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-[13px] font-medium text-[#D4D4D4]"
                    >
                      Subject <span className="text-[#3478E5]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="e.g. Research collaboration"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      className={`${inputBase} ${errors.subject ? 'border-red-400/70' : ''}`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-2 text-[13px] text-red-300"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-[13px] font-medium text-[#D4D4D4]"
                  >
                    Message <span className="text-[#3478E5]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us about your research goal, challenge, or timeline."
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`${inputBase} resize-y ${errors.message ? 'border-red-400/70' : ''}`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 text-[13px] text-red-300"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status feedback */}
                {submitState.kind === 'success' && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 border border-emerald-400/30 bg-emerald-950/30 p-4 text-[14px] leading-[1.6] text-emerald-100"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />
                    <p>{submitState.message}</p>
                  </div>
                )}

                {submitState.kind === 'unconfigured' && (
                  <div
                    role="alert"
                    className="mt-6 border border-[#3478E5]/45 bg-[#3478E5]/10 p-5 text-[14px] leading-[1.6] text-[#E5EEFF]"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#4B8CF0]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-white">
                          Direct Email Required
                        </p>
                        <p className="mt-1.5 text-[#D0DDF5]">{submitState.message}</p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={submitState.mailtoHref}
                            className="inline-flex min-h-[42px] items-center gap-2 bg-white px-4 py-2 text-[13px] font-semibold text-black transition-colors hover:bg-[#3478E5] hover:text-white"
                          >
                            <span>Open in Email Client</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex min-h-[42px] items-center gap-2 border border-white/25 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {submitState.kind === 'error' && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 border border-red-400/35 bg-red-950/30 p-4 text-[14px] leading-[1.6] text-red-100"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                      aria-hidden="true"
                    />
                    <div>
                      <p>{submitState.message}</p>
                      {submitState.mailtoHref && (
                        <a
                          href={submitState.mailtoHref}
                          className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-white underline underline-offset-4 hover:text-[#4B8CF0]"
                        >
                          <span>Email {SITE_INFO.email} directly</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitState.kind === 'submitting'}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-white px-7 py-3.5 text-[14px] font-semibold text-black transition-all duration-200 hover:bg-[#3478E5] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>
                      {submitState.kind === 'submitting'
                        ? 'Sending Enquiry…'
                        : 'Send Your Enquiry'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="text-[12px] text-[#8A8A8A]">
                    Required fields marked <span className="text-[#3478E5]">*</span>
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
