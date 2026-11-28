import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MessageSquare,
  HelpCircle,
} from 'lucide-react';
import { Section } from '../common/Section';
import { Button } from '../common/Button';
import { TestimonialCard } from '../common/TestimonialCard';
import { Reveal } from '../animations/Reveal';
import { GENERAL_FAQS } from '../../data/faqs';
import { EASE_SMOOTH, fadeUp } from '../../animations/variants';
import { API_BASE_URL, type TestimonialItem } from '../../lib/api';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function useCardsPerView(): number {
  const [perView, setPerView] = useState(() => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 768) return 2;
    return 1;
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setPerView(4);
      else if (window.innerWidth >= 768) setPerView(2);
      else setPerView(1);
    };
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return perView;
}

export function TestimonialsAndFaqSection() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const perView = useCardsPerView();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!API_BASE_URL) {
      setLoadingTestimonials(false);
      return;
    }
    let active = true;
    fetch(`${API_BASE_URL}/api/testimonials`)
      .then((r) => r.json())
      .then((data: { ok?: boolean; testimonials?: TestimonialItem[]; error?: string }) => {
        if (!active) return;
        if (!data.ok) {
          setFetchError(data.error || 'Unable to load testimonials.');
        } else if (Array.isArray(data.testimonials)) {
          setTestimonials(data.testimonials);
        }
      })
      .catch(() => {
        if (active) setFetchError('Unable to load testimonials right now.');
      })
      .finally(() => {
        if (active) setLoadingTestimonials(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(testimonials.length / perView));
  const safePage = pageIdx % totalPages;

  useEffect(() => {
    if (isPaused || totalPages <= 1 || reducedMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setPageIdx((prev) => (prev + 1) % totalPages);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalPages, reducedMotion]);

  const goPrev = () => {
    setDirection(-1);
    setPageIdx((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const goNext = () => {
    setDirection(1);
    setPageIdx((prev) => (prev + 1) % totalPages);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    const end = e.changedTouches[0]?.clientX ?? null;
    if (start !== null && end !== null && totalPages > 1) {
      const delta = start - end;
      if (Math.abs(delta) > 40) {
        if (delta > 0) goNext();
        else goPrev();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const visibleItems = testimonials.slice(
    safePage * perView,
    safePage * perView + perView
  );

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>(GENERAL_FAQS[0].id);

  return (
    <Section id="testimonials" className="relative bg-[#04060B] overflow-hidden">
      <div className="relative z-10 space-y-20">
        {/* Testimonials Carousel */}
        <Reveal variants={fadeUp} className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1769AA]/12 border border-[#5BB4F5]/25 backdrop-blur-md mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5BB4F5] shadow-[0_0_8px_#5BB4F5]" />
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EAF4FB]">
                  <span className="text-[#5BB4F5]">10 // </span>Client Telemetry
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                What Our Partners Say
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#9CA3AF]">
                Real experiences. Genuine partnerships. Meaningful results.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button to="/testimonials" variant="secondary" size="sm">
                View All
              </Button>
              <Button to="/submit-testimonial" size="sm" withArrow>
                Share Your Experience
              </Button>
            </div>
          </div>

          {loadingTestimonials ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-60 rounded-2xl bg-[#080D18]/80 border border-white/10 animate-pulse p-6"
                />
              ))}
            </div>
          ) : fetchError ? (
            <div className="rounded-3xl bg-[#080D18]/85 border border-white/10 p-8 text-center">
              <p className="text-sm text-[#9CA3AF]">{fetchError}</p>
            </div>
          ) : testimonials.length === 0 ? (
            <div className="rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 backdrop-blur-xl border border-white/12 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-white">
                  Be Our First Reviewer.
                </h3>
                <p className="text-sm text-[#9CA3AF]">
                  We value every customer experience. Share your journey with Alphoraa AI Innovations.
                </p>
              </div>
              <Button to="/submit-testimonial" withArrow className="shrink-0">
                Share Your Experience
              </Button>
            </div>
          ) : (
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              role="region"
              aria-roledescription="carousel"
              aria-label="Client testimonials"
              className="space-y-6 overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${safePage}-${perView}`}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: direction * 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, x: direction * -36 }}
                  transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASE_SMOOTH }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
                >
                  {visibleItems.map((item) => (
                    <TestimonialCard key={item.id} item={item} truncate />
                  ))}
                </motion.div>
              </AnimatePresence>

              {totalPages > 1 && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial pages">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={safePage === idx}
                        aria-label={`Show testimonial group ${idx + 1}`}
                        onClick={() => {
                          setDirection(idx > safePage ? 1 : -1);
                          setPageIdx(idx);
                        }}
                        className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                          safePage === idx
                            ? 'w-8 bg-gradient-to-r from-[#5BB4F5] to-[#F36B21]'
                            : 'w-2 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous testimonials"
                      className="w-10 h-10 rounded-xl bg-[#080D18]/90 border border-white/15 flex items-center justify-center text-[#EAF4FB] hover:border-[#F36B21] hover:bg-[#F36B21] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next testimonials"
                      className="w-10 h-10 rounded-xl bg-[#080D18]/90 border border-white/15 flex items-center justify-center text-[#EAF4FB] hover:border-[#F36B21] hover:bg-[#F36B21] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </Reveal>

        {/* FAQ + Business Conversation Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1769AA]/12 border border-[#5BB4F5]/25 backdrop-blur-md mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-[#5BB4F5]" aria-hidden="true" />
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EAF4FB]">
                Knowledge Base
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {GENERAL_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl backdrop-blur-xl border transition-all duration-250 overflow-hidden ${
                      isOpen
                        ? 'bg-[#0C1423]/95 border-[#5BB4F5]/45 shadow-[0_14px_32px_-12px_rgba(23,105,170,0.3)]'
                        : 'bg-[#080D18]/80 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F36B21]' : 'text-[#5BB4F5]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-sm text-[#EAF4FB]/78 leading-relaxed border-t border-white/[0.07] pt-3">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Business Conversation Spatial Portal */}
          <div className="lg:col-span-5">
            <div className="relative p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-[#0E1728]/95 via-[#070B14]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.85),0_0_32px_-8px_rgba(23,105,170,0.28),inset_0_1px_0_rgba(255,255,255,0.12)] space-y-5 overflow-hidden">
              {/* Top holographic accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#F36B21]/75 to-transparent"
              />

              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1769AA]/30 to-[#0B1424] border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center shadow-[0_0_20px_-4px_rgba(23,105,170,0.45)]">
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
              </span>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F36B21] mb-1.5">
                  Direct Architecture Sync
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Let&apos;s Build Something Intelligent Together.
                </h3>
                <p className="mt-2.5 text-sm text-[#EAF4FB]/75 leading-relaxed">
                  Have an idea or business challenge? Let&apos;s explore how Alphoraa AI Innovations can help.
                </p>
              </div>

              <div className="pt-1">
                <Button to="/contact" withArrow magnetic className="w-full justify-center">
                  Start a Conversation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}