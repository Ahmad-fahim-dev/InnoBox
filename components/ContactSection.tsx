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

const FIELD_ORDER: (keyof ContactFormValues)[] = [
  'name',
  'email',
  'organization',
  'subject',
  'message',
];

interface ContactSectionProps {
  compactHeading?: boolean;
}

/**
 * Grouped enquiry form (web-build.md › Components: text field 44 px+, 14 px
 * corners, 17 px text, placeholder in --placeholder; focus accent outline).
 * All states (idle / sending / success / unconfigured / error) are designed,
 * never colour-only (web-build.md › Rules of thumb).
 */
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
      // Move focus to the first invalid field so keyboard and screen-reader
      // users land directly where the problem is (accessibility.md › Vision).
      const firstInvalid = FIELD_ORDER.find((field) => validation.errors[field]);
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      }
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
        const firstInvalid = FIELD_ORDER.find((field) => data.errors?.[field]);
        if (firstInvalid) {
          document.getElementById(`contact-${firstInvalid}`)?.focus();
        }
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
    'w-full min-h-[44px] rounded-md bg-fill-2 px-4 py-2.5 text-[1.0625rem] leading-[1.4] text-label placeholder:text-placeholder transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[color:var(--accent)] focus-visible:outline-offset-0';

  const inputField = (field: keyof ContactFormValues, invalid: boolean) =>
    `${inputBase} ${invalid ? 'outline outline-1 outline-[color:var(--red)]' : ''}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`scroll-mt-20 bg-bg-grouped ${
        compactHeading ? 'py-14 lg:py-20' : 'py-20 lg:py-28'
      }`}
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-5">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: verified contact details */}
          <div className="lg:col-span-5">
            <Reveal>
              {compactHeading ? (
                <h2
                  id="contact-heading"
                  className="max-w-[26ch] text-balance text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.015em] text-label"
                >
                  Speak directly with our research team.
                </h2>
              ) : (
                <h2
                  id="contact-heading"
                  className="max-w-[24ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label"
                >
                  Let&apos;s Build Something Meaningful.
                </h2>
              )}
              <p className="prose-measure mt-5 text-[1.0625rem] leading-[1.5] text-label-2">
                Whether you are scoping an early exploratory session, academic
                collaboration, or full impact assessment, share a brief note and
                our team will respond directly.
              </p>

              <div className="mt-10 divide-y divide-separator">
                <div className="flex items-start gap-4 py-5">
                  <Mail
                    className="mt-1 h-5 w-5 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.8125rem] font-semibold text-label-2">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="mt-1 inline-flex min-h-[44px] items-center text-[1.0625rem] font-semibold text-accent-text underline-offset-2 hover:underline"
                    >
                      <span>{SITE_INFO.email}</span>
                      <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock
                    className="mt-1 h-5 w-5 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.8125rem] font-semibold text-label-2">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-[1.0625rem] tabular-nums text-label">
                      {SITE_INFO.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.8125rem] font-semibold text-label-2">
                      Registered Office
                    </p>
                    <address className="prose-measure mt-1 py-1.5 text-[1.0625rem] not-italic leading-[1.5] text-label-2">
                      {SITE_INFO.registeredOffice}
                    </address>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: validated enquiry form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Project enquiry form"
                className="rounded-lg bg-bg-cell p-6 sm:p-10"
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
                      className="mb-2 block text-[0.9375rem] font-semibold text-label"
                    >
                      Name <span className="text-accent-text">*</span>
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
                      className={inputField('name', Boolean(errors.name))}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-2 text-[0.9375rem] leading-[1.4] text-red-text"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-[0.9375rem] font-semibold text-label"
                    >
                      Email <span className="text-accent-text">*</span>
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
                      className={inputField('email', Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-2 text-[0.9375rem] leading-[1.4] text-red-text"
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
                      className="mb-2 block text-[0.9375rem] font-semibold text-label"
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
                      className={inputField('organization', false)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-[0.9375rem] font-semibold text-label"
                    >
                      Subject <span className="text-accent-text">*</span>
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
                      className={inputField('subject', Boolean(errors.subject))}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-2 text-[0.9375rem] leading-[1.4] text-red-text"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-[0.9375rem] font-semibold text-label"
                  >
                    Message <span className="text-accent-text">*</span>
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
                    className={`${inputField('message', Boolean(errors.message))} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 text-[0.9375rem] leading-[1.4] text-red-text"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status feedback */}
                {submitState.kind === 'success' && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-md border border-[rgba(52,199,89,0.35)] bg-[rgba(52,199,89,0.10)] p-4 text-[0.9375rem] leading-[1.5] text-green-text"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0"
                      aria-hidden="true"
                    />
                    <p>{submitState.message}</p>
                  </div>
                )}

                {submitState.kind === 'unconfigured' && (
                  <div
                    role="alert"
                    className="mt-6 rounded-md border border-[rgba(52,120,229,0.35)] bg-[rgba(52,120,229,0.08)] p-5 text-[0.9375rem] leading-[1.5] text-label"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-label">
                          Direct Email Required
                        </p>
                        <p className="mt-1.5 text-label-2">{submitState.message}</p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={submitState.mailtoHref}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent-fill px-4 text-[0.9375rem] font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85"
                          >
                            <span>Open in Email Client</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-fill-2 px-4 text-[0.9375rem] font-semibold text-accent-text transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85"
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
                    className="mt-6 flex items-start gap-3 rounded-md border border-[rgba(255,59,48,0.35)] bg-[rgba(255,59,48,0.10)] p-4 text-[0.9375rem] leading-[1.5] text-red-text"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4.5 w-4.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p>{submitState.message}</p>
                      {submitState.mailtoHref && (
                        <a
                          href={submitState.mailtoHref}
                          className="mt-2 inline-flex items-center gap-1.5 font-semibold text-label underline underline-offset-2 hover:no-underline"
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
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-accent-fill px-7 text-[1.0625rem] font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>
                      {submitState.kind === 'submitting'
                        ? 'Sending Enquiry…'
                        : 'Send Your Enquiry'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="text-[0.8125rem] text-label-2">
                    Required fields marked <span className="text-accent-text">*</span>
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
