import React, { useState, useCallback } from 'react';
import { Star, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { TurnstileWidget } from '../components/common/TurnstileWidget';
import { API_BASE_URL, TURNSTILE_SITE_KEY } from '../lib/api';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const MAX_REVIEW_LENGTH = 1500;

export default function SubmitTestimonial() {
  useDocumentMeta(
    'Share Your Experience | ALPHORAA AI INNOVATIONS',
    'Submit a testimonial about your experience working with Alphoraa AI Innovations.'
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [designation, setDesignation] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [consent, setConsent] = useState(false);

  const [turnstileToken, setTurnstileToken] = useState('');
  const [resetCounter, setResetCounter] = useState(0);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleVerify = useCallback((token: string) => setTurnstileToken(token), []);
  const handleExpire = useCallback(() => setTurnstileToken(''), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (review.trim().length < 15) {
      setError('Please write at least 15 characters describing your experience.');
      return;
    }
    if (!consent) {
      setError('Please confirm consent to publish your testimonial.');
      return;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setError('Please complete the verification challenge before submitting.');
      return;
    }
    if (!API_BASE_URL) {
      setError('Submission API is not configured yet.');
      return;
    }

    setIsSubmitting(true);
    try {
      const resp = await fetch(`${API_BASE_URL}/api/testimonials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          company_name: companyName.trim(),
          designation: designation.trim(),
          rating,
          review: review.trim(),
          consent: true,
          turnstile_token: turnstileToken,
        }),
      });
      const data = (await resp.json()) as { ok?: boolean; error?: string };
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || 'Failed to submit testimonial.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
      setTurnstileToken('');
      setResetCounter((c) => c + 1);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Testimonials', to: '/testimonials' },
          { label: 'Share Your Experience' },
        ]}
        title="Share Your Experience"
        subtitle="Tell us how Alphoraa AI Innovations helped your team. Your email is kept strictly private and never displayed publicly."
      />

      <section className="py-14 sm:py-20 bg-black">
        <Container className="max-w-2xl">
          <div className="p-7 sm:p-10 rounded-3xl bg-[#0A0A0A] border border-white/10">
            {submitted ? (
              <div className="space-y-5 py-4 text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#141414] text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Thank You for Your Feedback
                </h2>
                <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-md mx-auto">
                  Your testimonial has been submitted and is currently pending review by our team before publication.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <Button to="/testimonials" withArrow>
                    View Testimonials
                  </Button>
                  <Button to="/" variant="secondary">
                    Back to Home
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/5">
                  <h2 className="font-display text-xl font-bold text-white">
                    Customer Testimonial Form
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#5BB4F5]">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    Reviewed Before Publishing
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="t-name" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                      Full Name <span className="text-[#F36B21]">*</span>
                    </label>
                    <input
                      id="t-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black text-sm text-white focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="t-email" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                      Email Address <span className="text-[#F36B21]">*</span>
                    </label>
                    <input
                      id="t-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black text-sm text-white focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="t-company" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                      Company Name <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="t-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company or organization"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black text-sm text-white focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="t-designation" className="block text-xs font-semibold text-[#EAF4FB] mb-1.5">
                      Designation <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="t-designation"
                      type="text"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="Role / Title"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black text-sm text-white focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <span className="block text-xs font-semibold text-[#EAF4FB] mb-2">
                    Rating <span className="text-[#F36B21]">*</span>
                  </span>
                  <div className="flex items-center gap-2" role="radiogroup" aria-label="Rating">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        role="radio"
                        aria-checked={rating === starValue}
                        aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
                        onClick={() => setRating(starValue)}
                        className="p-2 rounded-xl bg-black border border-white/10 hover:border-[#F36B21]/60 cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            starValue <= rating ? 'fill-[#F36B21] text-[#F36B21]' : 'text-[#9CA3AF]/40'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-mono text-[#9CA3AF]">{rating} / 5</span>
                  </div>
                </div>

                {/* Review */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="t-review" className="block text-xs font-semibold text-[#EAF4FB]">
                      Written Review <span className="text-[#F36B21]">*</span>
                    </label>
                    <span className="text-[11px] font-mono text-[#9CA3AF] tabular-nums">
                      {review.length} / {MAX_REVIEW_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="t-review"
                    rows={4}
                    required
                    maxLength={MAX_REVIEW_LENGTH}
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Share how working with Alphoraa AI Innovations impacted your project or operations..."
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black text-sm text-white focus:border-[#1769AA] focus:outline-none"
                  />
                </div>

                {/* Consent */}
                <label className="flex items-start gap-3 p-4 rounded-2xl bg-black border border-white/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#F36B21] shrink-0"
                  />
                  <span className="text-xs text-[#9CA3AF] leading-relaxed">
                    I confirm that this testimonial reflects my genuine experience and authorize Alphoraa AI Innovations to publish my name, company, designation and review on its website. <span className="text-[#F36B21]">*</span>
                  </span>
                </label>

                <TurnstileWidget
                  onVerify={handleVerify}
                  onExpire={handleExpire}
                  resetSignal={resetCounter}
                />

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400"
                  >
                    {error}
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#9CA3AF]">
                    Your email address will never be published.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl gradient-accent-cta text-white text-sm font-semibold min-h-[48px] hover:brightness-105 transition-all disabled:opacity-70 cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <span>Submit Testimonial</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
