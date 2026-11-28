import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown, Cpu, Layers, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { DemoTag } from '../components/common/DemoTag';
import { IconRenderer } from '../components/common/IconRenderer';
import { getServiceBySlug, SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import NotFound from './NotFound';

export default function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useDocumentMeta(
    service ? service.title : 'Service Not Found',
    service ? service.tagline : 'Requested service was not found.'
  );

  if (!service) {
    return <NotFound />;
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        title={service.title}
        subtitle={service.tagline}
      />

      <section className="relative py-14 sm:py-24 bg-[#030508] overflow-hidden">
        {/* Ambient volumetric glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-24 left-[8%] w-[460px] h-[460px] rounded-full bg-[#1769AA]/14 blur-[135px]" />
          <div className="absolute bottom-24 right-[8%] w-[420px] h-[420px] rounded-full bg-[#F36B21]/10 blur-[135px]" />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-12">
              {/* Overview */}
              <div className="relative p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/10 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.1)] space-y-4 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/65 to-transparent"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1769AA]/30 to-[#0B1424] border border-[#5BB4F5]/35 text-[#7CC4FA] flex items-center justify-center">
                      <IconRenderer name={service.icon} className="w-5 h-5" />
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                      Service Overview
                    </h2>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#5BB4F5]/75">
                    SPEC-OVERVIEW
                  </span>
                </div>
                <p className="text-base text-[#EAF4FB]/80 leading-relaxed">
                  {service.overview}
                </p>
              </div>

              {/* What We Build */}
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <Layers className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-white">
                    What We Build
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.whatWeBuild.map((item, idx) => (
                    <div
                      key={item.title}
                      className="group p-6 rounded-2xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/10 hover:border-[#5BB4F5]/45 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.8)] transition-all duration-250 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-white group-hover:text-[#7CC4FA] transition-colors">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[10px] text-[#5BB4F5]/75">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="text-sm text-[#9CA3AF] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typical Use Cases */}
              <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/10 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85)]">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
                  Typical Use Cases
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.useCases.map((uc) => (
                    <li key={uc} className="flex items-start gap-3 text-sm text-[#EAF4FB]/90">
                      <span className="mt-0.5 w-5 h-5 rounded-lg bg-[#1769AA]/20 border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{uc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process Steps */}
              <div>
                <h2 className="font-display text-2xl font-bold text-white mb-5">
                  Implementation Approach
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.process.map((step, idx) => (
                    <div
                      key={step.step}
                      className="p-6 rounded-2xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/10 hover:border-[#F36B21]/40 transition-colors space-y-2"
                    >
                      <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[#F36B21]">
                        Phase 0{idx + 1}
                      </span>
                      <h3 className="font-display text-base font-bold text-white">
                        {step.step}
                      </h3>
                      <p className="text-sm text-[#9CA3AF] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Proposed Technologies */}
              <div className="p-7 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#5BB4F5]" aria-hidden="true" />
                    <h2 className="font-display text-xl font-bold text-white">
                      Proposed Technologies
                    </h2>
                  </div>
                  <DemoTag label="Proposed stack, pending confirmation" />
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {service.proposedTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-2 rounded-xl bg-[#04060B]/90 border border-white/10 font-mono text-xs text-[#EAF4FB] hover:border-[#5BB4F5]/45 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Service-specific FAQs */}
              {service.faqs.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white mb-4">
                    Service Questions
                  </h2>
                  <div className="divide-y divide-white/10 border border-white/10 bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 rounded-3xl px-6 sm:px-7">
                    {service.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <span className="font-display text-sm sm:text-base font-semibold text-white">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#9CA3AF] shrink-0 transition-transform ${
                                isOpen ? 'rotate-180 text-[#F36B21]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <p className="pb-5 text-sm text-[#EAF4FB]/78 leading-relaxed">
                              {faq.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Side CTA */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="relative p-7 rounded-3xl keep-dark bg-gradient-to-br from-[#101C33] via-[#0A1220] to-[#050810] border border-[#5BB4F5]/30 text-white shadow-[0_24px_54px_-14px_rgba(23,105,170,0.35),inset_0_1px_0_rgba(255,255,255,0.14)] space-y-5 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#F36B21]/75 to-transparent"
                />
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F36B21]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Project Scoping</span>
                </div>
                <h2 className="font-display text-2xl font-bold">
                  Discuss {service.shortTitle}
                </h2>
                <p className="text-sm text-[#EAF4FB]/80 leading-relaxed">
                  Share your operational requirements and explore how {service.title} can fit into your workflow.
                </p>
                <Button
                  to={`/contact?service=${encodeURIComponent(service.slug)}`}
                  variant="light"
                  withArrow
                  className="w-full"
                >
                  Discuss this service
                </Button>
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/10 space-y-4">
                <h3 className="font-display text-base font-bold text-white">
                  Related Services
                </h3>
                <div className="space-y-2">
                  {related.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/services/${rel.slug}`}
                      className="group flex items-center justify-between gap-2 p-3 rounded-xl border border-transparent hover:border-white/10 hover:bg-white/[0.04] transition-all"
                    >
                      <span className="text-sm font-medium text-[#EAF4FB]/90 group-hover:text-[#7CC4FA] transition-colors">
                        {rel.title}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#F36B21] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}