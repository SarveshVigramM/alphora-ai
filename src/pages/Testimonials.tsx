import { useState, useEffect } from 'react';
import { MessageSquarePlus, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { TestimonialCard } from '../components/common/TestimonialCard';
import { API_BASE_URL, type TestimonialItem } from '../lib/api';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Testimonials() {
  useDocumentMeta(
    'Customer Experiences | ALPHORAA AI INNOVATIONS',
    'Discover what our customers and partners say about working with Alphoraa AI Innovations.'
  );

  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!API_BASE_URL) {
      setLoading(false);
      return;
    }
    let active = true;
    fetch(`${API_BASE_URL}/api/testimonials`)
      .then((r) => r.json())
      .then((data: { ok?: boolean; testimonials?: TestimonialItem[]; error?: string }) => {
        if (!active) return;
        if (!data.ok) {
          setError(data.error || 'Unable to load testimonials.');
        } else {
          setTestimonials(data.testimonials || []);
        }
      })
      .catch(() => {
        if (active) setError('Unable to load testimonials right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const featured = testimonials.filter((t) => t.featured);

  return (
    <>
      {/* Section 1 – Hero */}
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Testimonials' }]}
        title="Customer Experiences"
        subtitle="Discover what our customers and partners say about working with Alphoraa AI Innovations."
      />

      <section className="py-14 sm:py-20 bg-black">
        <Container className="space-y-16">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-64 rounded-2xl bg-[#0A0A0A] border border-white/10 animate-pulse p-6"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-3xl bg-[#0A0A0A] border border-white/10 p-8 text-center">
              <p className="text-sm text-[#9CA3AF]">{error}</p>
            </div>
          ) : testimonials.length === 0 ? (
            /* Empty State */
            <div className="rounded-3xl bg-[#0A0A0A] border border-white/10 p-10 sm:p-14 text-center max-w-2xl mx-auto space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-[#5BB4F5]">
                Customer Stories
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Be Our First Reviewer.
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF]">
                We value every customer experience. Share your journey with Alphoraa AI Innovations.
              </p>
              <div className="pt-2">
                <Button to="/submit-testimonial" withArrow>
                  Share Your Experience
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Section 2 – Featured Testimonials */}
              {featured.length > 0 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                      Featured Testimonials
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {featured.map((item) => (
                      <TestimonialCard key={item.id} item={item} truncate={false} />
                    ))}
                  </div>
                </div>
              )}

              {/* Section 3 – All Testimonials */}
              <div className="space-y-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  All Client Reviews
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {testimonials.map((item) => (
                    <TestimonialCard key={item.id} item={item} truncate={false} />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Section 4 – Submit Your Experience */}
          <div className="rounded-3xl bg-[#0A0A0A] border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F36B21]">
                <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                Client Feedback
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Your Experience Matters.
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF]">
                Have you worked with Alphoraa AI Innovations? Share your experience with us.
              </p>
            </div>
            <div className="shrink-0">
              <Button to="/submit-testimonial" size="lg" withArrow>
                Share Your Experience
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
