import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { isEmailJsConfigured, siteConfig } from '../config/site';
import { Button, ExternalButtonLink } from './Button';

interface FormValues {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent' }
  | { status: 'fallback'; mailtoHref: string; summaryText: string }
  | { status: 'error'; message: string; mailtoHref: string };

const PROJECT_TYPES = [
  'Website Development',
  'UI/UX Design',
  'Business Website',
  'E-commerce Website',
  'Web Application',
  'Website Maintenance',
  'Other / Consultation',
];

const BUDGET_RANGES = [
  'Prefer not to say',
  'Under $1,500',
  '$1,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
];

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  company: '',
  projectType: 'Website Development',
  budget: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function buildMailto(values: FormValues): { href: string; summary: string } {
  const subject = `[DEVZINITY Enquiry] ${values.projectType} — ${values.fullName}`;
  const summary = [
    `Full Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Company / Brand: ${values.company || 'Not specified'}`,
    `Project Type: ${values.projectType}`,
    `Budget Range: ${values.budget || 'Not specified'}`,
    '',
    'Project Description:',
    values.description,
  ].join('\n');

  const href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(summary)}`;

  return { href, summary };
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const emailJsActive = isEmailJsConfigured();

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.projectType.trim()) {
      next.projectType = 'Please select a project type.';
    }
    if (!data.description.trim() || data.description.trim().length < 15) {
      next.description = 'Please share a brief description (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status === 'error' || submitState.status === 'fallback') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const { href: mailtoHref, summary: summaryText } = buildMailto(values);

    // Honest fallback if EmailJS environment variables are not configured
    if (!emailJsActive) {
      setSubmitState({ status: 'fallback', mailtoHref, summaryText });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: siteConfig.emailJs.serviceId,
          template_id: siteConfig.emailJs.templateId,
          user_id: siteConfig.emailJs.publicKey,
          template_params: {
            from_name: values.fullName.trim(),
            from_email: values.email.trim(),
            company: values.company.trim() || 'Not specified',
            project_type: values.projectType,
            budget: values.budget || 'Not specified',
            message: values.description.trim(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error('The email service rejected the request.');
      }

      setSubmitState({ status: 'sent' });
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not send your enquiry through the email service right now. You can send it directly with your email app instead.',
        mailtoHref,
      });
    }
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Silent fallback if clipboard is unavailable
    }
  };

  const inputBase =
    'mt-2 w-full rounded-xl border bg-[#080A12]/80 px-4 py-3.5 text-base sm:py-3 sm:text-sm text-[#F5F5FA] placeholder-[#969BAE]/55 transition focus:border-[#168BFF] focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card rounded-2xl p-5 sm:rounded-3xl sm:p-8 lg:p-10"
    >
      {!emailJsActive && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#168BFF]/22 bg-[#168BFF]/[0.06] p-4 text-xs leading-relaxed text-[#C9D6F2]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#168BFF]" aria-hidden="true" />
          <span>
            This frontend demo is not yet connected to a live email delivery service.
            Submitting prepares a pre-filled email draft via{' '}
            <strong className="font-semibold text-[#F5F5FA]">mailto:</strong> so nothing is
            falsely marked as sent.
          </span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5FA]">
            Full Name <span className="text-[#168BFF]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={`${inputBase} ${
              errors.fullName ? 'border-rose-500/70' : 'border-[#F5F5FA]/10'
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-rose-400">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5FA]">
            Email Address <span className="text-[#168BFF]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="alex@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`${inputBase} ${
              errors.email ? 'border-rose-500/70' : 'border-[#F5F5FA]/10'
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-rose-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5FA]">
            Company / Brand
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="Studio / Startup Name"
            className={`${inputBase} border-[#F5F5FA]/10`}
          />
        </div>

        <div>
          <label htmlFor="projectType" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5FA]">
            Project Type <span className="text-[#168BFF]">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={(e) => handleChange('projectType', e.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            className={`${inputBase} border-[#F5F5FA]/10`}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#0D1120] text-[#F5F5FA]">
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="budget" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5FA]">
          Budget Range <span className="text-[#969BAE] font-normal normal-case tracking-normal">(Optional)</span>
        </label>
        <select
          id="budget"
          name="budget"
          value={values.budget}
          onChange={(e) => handleChange('budget', e.target.value)}
          className={`${inputBase} border-[#F5F5FA]/10`}
        >
          <option value="" className="bg-[#0D1120] text-[#969BAE]">
            Select an estimated range
          </option>
          {BUDGET_RANGES.map((range) => (
            <option key={range} value={range} className="bg-[#0D1120] text-[#F5F5FA]">
              {range}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="description" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5FA]">
          Project Description <span className="text-[#168BFF]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={values.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Tell us about your vision, key goals, timeline, and any references..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
          className={`${inputBase} resize-y ${
            errors.description ? 'border-rose-500/70' : 'border-[#F5F5FA]/10'
          }`}
        />
        {errors.description && (
          <p id="description-error" className="mt-1.5 text-xs text-rose-400">
            {errors.description}
          </p>
        )}
      </div>

      {/* Feedback States */}
      {submitState.status === 'sent' && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#F5F5FA]">Enquiry delivered</p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-200/90">
              Your message was sent via our configured email service. Thank you for reaching out
              to DEVZINITY.
            </p>
          </div>
        </div>
      )}

      {submitState.status === 'fallback' && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-[#168BFF]/35 bg-[#101426] p-5"
        >
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#168BFF]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-semibold text-[#F5F5FA]">
                Your enquiry draft is ready — not sent yet
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#969BAE]">
                No backend or third-party mail integration is active on this build. Click below
                to open your pre-filled draft in your email client, or copy the enquiry summary
                directly.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ExternalButtonLink href={submitState.mailtoHref} variant="primary" size="sm">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </ExternalButtonLink>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopySummary(submitState.summaryText)}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {submitState.status === 'error' && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
            <div>
              <p className="text-xs leading-relaxed">{submitState.message}</p>
              <a
                href={submitState.mailtoHref}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5FA] underline decoration-[#168BFF] underline-offset-4"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send via email app</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#969BAE]">
          Fields marked <span className="text-[#168BFF]">*</span> are required.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={submitState.status === 'submitting'}
          className="min-h-[48px] w-full sm:w-auto"
        >
          {submitState.status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>{emailJsActive ? 'Send Project Enquiry' : 'Prepare Email Enquiry'}</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
