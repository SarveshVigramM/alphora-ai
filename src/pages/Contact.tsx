import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
  Terminal,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/config';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { API_BASE_URL, INTEREST_OPTIONS, TURNSTILE_SITE_KEY } from '../lib/api';

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  interestType: string;
  service: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const MAX_DESC_LENGTH = 1000;

export default function Contact() {
  useDocumentMeta(
    'Contact ALPHORAA AI INNOVATIONS',
    'Start a conversation about Agentic AI, custom automation, or enterprise software engineering.'
  );

  const [searchParams] = useSearchParams();
  const initialServiceSlug = searchParams.get('service') || '';
  const initialInterest = searchParams.get('interest') || '';

  const matchedService = SERVICES.find((s) => s.slug === initialServiceSlug);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    interestType: initialInterest || (matchedService ? 'AI & Technology Services' : ''),
    service: matchedService
      ? matchedService.title
      : initialInterest === 'Upcoming Products'
      ? 'Upcoming Products'
      : '',
    description: '',
  });

  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | undefined>(undefined);

  const fieldRefs = {
    fullName: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    company: useRef<HTMLInputElement>(null),
    interestType: useRef<HTMLSelectElement>(null),
    service: useRef<HTMLSelectElement>(null),
    description: useRef<HTMLTextAreaElement>(null),
  };

  useEffect(() => {
    if (matchedService) {
      setValues((prev) => ({
        ...prev,
        interestType: prev.interestType || 'AI & Technology Services',
        service: matchedService.title,
      }));
    }
  }, [matchedService]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || submittedData) return;

    const renderWidget = () => {
      if (!turnstileContainerRef.current || !window.turnstile) return;
      turnstileContainerRef.current.innerHTML = '';
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'dark',
        callback: (token: string) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existing = document.querySelector('script[data-turnstile="true"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.dataset.turnstile = 'true';
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      existing.addEventListener('load', renderWidget);
      return () => existing.removeEventListener('load', renderWidget);
    }
  }, [submittedData]);

  const validateField = (name: keyof FormValues, val: string): string => {
    const trimmed = val.trim();
    switch (name) {
      case 'fullName':
        return trimmed.length < 2 ? 'Please enter your full name (at least 2 characters).' : '';
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
          ? ''
          : 'Please enter a valid business email address.';
      case 'phone': {
        const digitsOnly = trimmed.replace(/[\s\-+()]/g, '');
        if (!/^[+\d\s\-()]+$/.test(trimmed) || digitsOnly.length < 7 || digitsOnly.length > 15) {
          return 'Enter a valid phone number (7 to 15 digits, +, spaces, or dashes allowed).';
        }
        return '';
      }
      case 'company':
        return '';
      case 'interestType':
        return trimmed ? '' : 'Please select what you are interested in.';
      case 'service':
        return trimmed ? '' : 'Please select a service.';
      case 'description':
        return trimmed.length < 10
          ? 'Please describe your enquiry (at least 10 characters).'
          : '';
      default:
        return '';
    }
  };

  const handleChange = (name: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, val) }));
    }
  };

  const handleQuickSelect = (serviceTitle: string, interest = 'AI & Technology Services') => {
    setValues((prev) => ({
      ...prev,
      interestType: interest,
      service: serviceTitle,
    }));
    setErrors((prev) => ({ ...prev, interestType: '', service: '' }));
  };

  const handleBlur = (name: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values[name]) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const fieldOrder: Array<keyof FormValues> = [
      'fullName',
      'email',
      'phone',
      'company',
      'interestType',
      'service',
      'description',
    ];
    const nextErrors: FormErrors = {};
    const nextTouched: Partial<Record<keyof FormValues, boolean>> = {};

    let firstInvalid: keyof FormValues | null = null;
    for (const key of fieldOrder) {
      nextTouched[key] = true;
      const err = validateField(key, values[key]);
      if (err) {
        nextErrors[key] = err;
        if (!firstInvalid) firstInvalid = key;
      }
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setSubmitError('Please complete the verification challenge before submitting.');
      return;
    }

    if (!API_BASE_URL) {
      setSubmitError(
        'Lead API endpoint is not configured yet (VITE_API_BASE_URL). Deploy the Cloudflare Worker and set VITE_API_BASE_URL to enable live submissions.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const resp = await fetch(`${API_BASE_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          company_name: values.company.trim(),
          interest_type: values.interestType,
          service_required: values.service,
          message: values.description.trim(),
          turnstile_token: turnstileToken,
        }),
      });
      const data = (await resp.json()) as { ok?: boolean; error?: string };
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }
      setSubmittedData(values);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      if (window.turnstile && turnstileWidgetIdRef.current) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
        setTurnstileToken('');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmitError('');
    setTurnstileToken('');
    setValues({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      interestType: '',
      service: '',
      description: '',
    });
    setTouched({});
    setErrors({});
  };

  const quickPresets = [
    ...SERVICES.slice(0, 4).map((s) => ({
      label: s.title,
      interest: 'AI & Technology Services',
    })),
    { label: 'Upcoming Products', interest: 'Upcoming Products' },
  ];

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title="Let's Build Something Intelligent"
        subtitle="Share your operational challenge or project concept. Our engineering team will review your requirements and get in touch shortly."
      />

      <section className="relative py-14 sm:py-20 bg-[#030508] overflow-hidden">
        {/* Ambient volumetric glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-24 left-[8%] w-[440px] h-[440px] rounded-full bg-[#1769AA]/14 blur-[130px]" />
          <div className="absolute bottom-20 right-[6%] w-[400px] h-[400px] rounded-full bg-[#F36B21]/12 blur-[130px]" />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Live Architecture Brief + Contact Telemetry */}
            <div className="lg:col-span-5 space-y-6">
              {/* Live Architecture Brief Preview */}
              <div className="relative p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#0E1728]/95 via-[#070B14]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] space-y-4 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/75 to-transparent"
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7CC4FA]">
                      Live Scope Telemetry
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#5BB4F5]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] animate-pulse" />
                    SYNCING
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#04060B]/85 border border-white/[0.08] font-mono text-xs space-y-2.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#9CA3AF]">ORGANIZATION:</span>
                    <span className="text-white truncate">
                      {values.company.trim() || values.fullName.trim() || 'Pending input...'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#9CA3AF]">TRACK:</span>
                    <span className="text-[#7CC4FA] truncate">
                      {values.interestType || 'Select category'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#9CA3AF]">MODULE:</span>
                    <span className="text-[#F36B21] truncate">
                      {values.service || 'Select service'}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-white/[0.06]">
                    <span className="text-[#9CA3AF] block mb-1">BRIEF SUMMARY:</span>
                    <p className="text-[#EAF4FB]/80 line-clamp-2 font-sans text-xs leading-relaxed">
                      {values.description.trim() ||
                        'Select a capability preset on the right or outline your workflow challenge.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Details Card */}
              <div className="relative p-7 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 backdrop-blur-xl border border-white/10 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-white">
                    Direct Channels
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5BB4F5]/80">
                    NODE-IN
                  </span>
                </div>

                <ul className="space-y-4 text-sm text-[#9CA3AF]">
                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#5BB4F5]">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contactPlaceholders.email}`}
                        className="text-[#EAF4FB] hover:text-[#F36B21] transition-colors"
                      >
                        {SITE_CONFIG.contactPlaceholders.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#5BB4F5]">Phone</p>
                      <span className="text-[#EAF4FB]">{SITE_CONFIG.contactPlaceholders.phone}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#5BB4F5]">Office Address</p>
                      <span className="text-[#EAF4FB]">{SITE_CONFIG.contactPlaceholders.address}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#5BB4F5]">Office Hours</p>
                      <span className="text-[#EAF4FB]">{SITE_CONFIG.contactPlaceholders.hours}</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Global Remote Collaboration Card */}
              <div className="p-6 rounded-3xl keep-dark bg-gradient-to-br from-[#0B1322] to-[#050810] border border-white/10 text-white overflow-hidden relative">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F36B21] mb-2">
                  Global Remote Collaboration
                </p>
                <p className="text-sm text-[#EAF4FB]/80 leading-relaxed mb-4">
                  Structured discovery workshops and engineering sprints tailored across time zones.
                </p>
                <svg viewBox="0 0 360 110" fill="none" className="w-full h-24" aria-hidden="true">
                  <path d="M20 85 Q100 25 180 60 T340 35" stroke="#5BB4F5" strokeWidth="1.75" strokeDasharray="4 4" />
                  <circle cx="48" cy="71" r="4.5" fill="#7CC4FA" />
                  <circle cx="180" cy="60" r="6.5" fill="#F36B21" />
                  <circle cx="310" cy="41" r="4.5" fill="#7CC4FA" />
                  <circle cx="180" cy="60" r="15" stroke="#F36B21" strokeOpacity="0.45" />
                </svg>
              </div>
            </div>

            {/* Right Column: Validated Spatial Enquiry Console */}
            <div className="lg:col-span-7">
              <div className="relative p-7 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0E1728]/95 via-[#070B14]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.88),0_0_32px_-8px_rgba(23,105,170,0.25),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden">
                {/* Top holographic beam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F36B21]/75 to-transparent"
                />

                <AnimatePresence mode="wait">
                  {submittedData ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6 py-4"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-[#1769AA]/20 border border-[#5BB4F5]/35 text-[#7CC4FA] flex items-center justify-center shadow-[0_0_24px_-4px_rgba(23,105,170,0.5)]">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                      </div>

                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F36B21]">
                          Transmission Confirmed
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
                          Enquiry Submitted Successfully
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-[#EAF4FB]/78 leading-relaxed">
                          Thank you for contacting Alphoraa AI Innovations. Our engineering team will review your architecture brief and respond shortly.
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-[#04060B]/90 border border-white/10 space-y-2.5 text-sm">
                        <p>
                          <span className="font-mono text-xs text-[#5BB4F5]">EMAIL:</span>{' '}
                          <span className="text-white">{submittedData.email}</span>
                        </p>
                        {submittedData.company && (
                          <p>
                            <span className="font-mono text-xs text-[#5BB4F5]">COMPANY:</span>{' '}
                            <span className="text-white">{submittedData.company}</span>
                          </p>
                        )}
                        <p>
                          <span className="font-mono text-xs text-[#5BB4F5]">INTERESTED IN:</span>{' '}
                          <span className="text-white">{submittedData.interestType}</span>
                        </p>
                        <p>
                          <span className="font-mono text-xs text-[#5BB4F5]">SERVICE REQUIRED:</span>{' '}
                          <span className="text-[#F36B21] font-medium">{submittedData.service}</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-accent-cta text-white text-sm font-semibold min-h-[46px] hover:brightness-110 transition-all cursor-pointer"
                      >
                        <span>Send Another Enquiry</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                          Initiate Project Brief
                        </h2>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1769AA]/15 border border-[#5BB4F5]/30 text-[11px] font-mono text-[#7CC4FA]">
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          Encrypted Lead Intake
                        </span>
                      </div>

                      {/* Quick Capability Chips */}
                      <div className="space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF] flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-[#F36B21]" aria-hidden="true" />
                          <span>Quick Capability Preset</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {quickPresets.map((preset) => {
                            const active = values.service === preset.label;
                            return (
                              <button
                                key={preset.label}
                                type="button"
                                onClick={() => handleQuickSelect(preset.label, preset.interest)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                                  active
                                    ? 'bg-gradient-to-r from-[#1769AA] to-[#2684D1] text-white border border-[#5BB4F5]/50 shadow-[0_4px_14px_-4px_rgba(23,105,170,0.6)]'
                                    : 'bg-[#04060B]/80 text-[#9CA3AF] border border-white/10 hover:border-[#5BB4F5]/45 hover:text-white'
                                }`}
                              >
                                {preset.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Full Name */}
                        <div>
                          <label htmlFor="fullName" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                            Full Name <span className="text-[#F36B21]">*</span>
                          </label>
                          <input
                            ref={fieldRefs.fullName}
                            id="fullName"
                            type="text"
                            value={values.fullName}
                            onChange={(e) => handleChange('fullName', e.target.value)}
                            onBlur={() => handleBlur('fullName')}
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                            placeholder="Your full name"
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#04060B]/90 text-white placeholder:text-[#9CA3AF]/60 focus:bg-[#0B1220] focus:outline-none transition-colors ${
                              errors.fullName ? 'border-red-500' : 'border-white/12 focus:border-[#5BB4F5]'
                            }`}
                          />
                          {errors.fullName && (
                            <p id="fullName-error" className="mt-1.5 text-xs text-red-400">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        {/* Business Email */}
                        <div>
                          <label htmlFor="email" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                            Business Email <span className="text-[#F36B21]">*</span>
                          </label>
                          <input
                            ref={fieldRefs.email}
                            id="email"
                            type="email"
                            value={values.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            onBlur={() => handleBlur('email')}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            placeholder="you@example.com"
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#04060B]/90 text-white placeholder:text-[#9CA3AF]/60 focus:bg-[#0B1220] focus:outline-none transition-colors ${
                              errors.email ? 'border-red-500' : 'border-white/12 focus:border-[#5BB4F5]'
                            }`}
                          />
                          {errors.email && (
                            <p id="email-error" className="mt-1.5 text-xs text-red-400">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <label htmlFor="phone" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                            Phone Number <span className="text-[#F36B21]">*</span>
                          </label>
                          <input
                            ref={fieldRefs.phone}
                            id="phone"
                            type="tel"
                            value={values.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            onBlur={() => handleBlur('phone')}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'phone-error' : undefined}
                            placeholder="+91 98765 43210"
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#04060B]/90 text-white placeholder:text-[#9CA3AF]/60 focus:bg-[#0B1220] focus:outline-none transition-colors ${
                              errors.phone ? 'border-red-500' : 'border-white/12 focus:border-[#5BB4F5]'
                            }`}
                          />
                          {errors.phone && (
                            <p id="phone-error" className="mt-1.5 text-xs text-red-400">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        {/* Company Name (Optional) */}
                        <div>
                          <label htmlFor="company" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                            Company Name <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                          </label>
                          <input
                            ref={fieldRefs.company}
                            id="company"
                            type="text"
                            value={values.company}
                            onChange={(e) => handleChange('company', e.target.value)}
                            placeholder="Your company name"
                            className="w-full px-4 py-3 rounded-xl border border-white/12 focus:border-[#5BB4F5] text-sm bg-[#04060B]/90 text-white placeholder:text-[#9CA3AF]/60 focus:bg-[#0B1220] focus:outline-none transition-colors"
                          />
                        </div>

                        {/* Interested In */}
                        <div>
                          <label htmlFor="interestType" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                            Interested In <span className="text-[#F36B21]">*</span>
                          </label>
                          <select
                            ref={fieldRefs.interestType}
                            id="interestType"
                            value={values.interestType}
                            onChange={(e) => handleChange('interestType', e.target.value)}
                            onBlur={() => handleBlur('interestType')}
                            aria-invalid={Boolean(errors.interestType)}
                            aria-describedby={errors.interestType ? 'interestType-error' : undefined}
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#04060B]/90 text-white focus:bg-[#0B1220] focus:outline-none transition-colors ${
                              errors.interestType ? 'border-red-500' : 'border-white/12 focus:border-[#5BB4F5]'
                            }`}
                          >
                            <option value="">Select category...</option>
                            {INTEREST_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {errors.interestType && (
                            <p id="interestType-error" className="mt-1.5 text-xs text-red-400">
                              {errors.interestType}
                            </p>
                          )}
                        </div>

                        {/* Service Required */}
                        <div>
                          <label htmlFor="service" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                            Service Required <span className="text-[#F36B21]">*</span>
                          </label>
                          <select
                            ref={fieldRefs.service}
                            id="service"
                            value={values.service}
                            onChange={(e) => handleChange('service', e.target.value)}
                            onBlur={() => handleBlur('service')}
                            aria-invalid={Boolean(errors.service)}
                            aria-describedby={errors.service ? 'service-error' : undefined}
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#04060B]/90 text-white focus:bg-[#0B1220] focus:outline-none transition-colors ${
                              errors.service ? 'border-red-500' : 'border-white/12 focus:border-[#5BB4F5]'
                            }`}
                          >
                            <option value="">Select a service...</option>
                            {SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                            <option value="Upcoming Products">Upcoming Products</option>
                            <option value="Business Collaboration">Business Collaboration</option>
                            <option value="General Enquiry">General Enquiry</option>
                          </select>
                          {errors.service && (
                            <p id="service-error" className="mt-1.5 text-xs text-red-400">
                              {errors.service}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="description" className="block text-xs font-semibold text-[#EAF4FB]">
                            Project Description <span className="text-[#F36B21]">*</span>
                          </label>
                          <span className="text-[11px] font-mono text-[#9CA3AF] tabular-nums">
                            {values.description.length} / {MAX_DESC_LENGTH}
                          </span>
                        </div>
                        <textarea
                          ref={fieldRefs.description}
                          id="description"
                          rows={4}
                          maxLength={MAX_DESC_LENGTH}
                          value={values.description}
                          onChange={(e) => handleChange('description', e.target.value)}
                          onBlur={() => handleBlur('description')}
                          aria-invalid={Boolean(errors.description)}
                          aria-describedby={errors.description ? 'description-error' : undefined}
                          placeholder="Outline the workflow you want to improve, key systems involved, and desired timeline..."
                          className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#04060B]/90 text-white placeholder:text-[#9CA3AF]/60 focus:bg-[#0B1220] focus:outline-none transition-colors ${
                            errors.description ? 'border-red-500' : 'border-white/12 focus:border-[#5BB4F5]'
                          }`}
                        />
                        {errors.description && (
                          <p id="description-error" className="mt-1.5 text-xs text-red-400">
                            {errors.description}
                          </p>
                        )}
                      </div>

                      {TURNSTILE_SITE_KEY && (
                        <div className="pt-1">
                          <div ref={turnstileContainerRef} />
                        </div>
                      )}

                      {submitError && (
                        <div
                          role="alert"
                          className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400"
                        >
                          {submitError}
                        </div>
                      )}

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-xs text-[#9CA3AF]">
                          Your enquiry is securely stored and routed to our team.
                        </p>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl gradient-accent-cta text-white text-sm font-semibold min-h-[48px] hover:brightness-110 shadow-[0_8px_24px_-4px_rgba(243,107,33,0.45)] transition-all disabled:opacity-70 cursor-pointer whitespace-nowrap"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                              <span>Submitting Enquiry...</span>
                            </>
                          ) : (
                            <>
                              <span>Submit Enquiry</span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}