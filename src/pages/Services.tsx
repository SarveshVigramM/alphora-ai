import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Layers } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { IconRenderer } from '../components/common/IconRenderer';
import { Reveal } from '../components/animations/Reveal';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Services() {
  useDocumentMeta(
    'AI & Software Engineering Services',
    'Explore Agentic AI development, Machine Learning solutions, workflow automation, custom software, and enterprise AI architecture.'
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        title="Intelligent Engineering Services"
        subtitle="Practical AI systems, autonomous agent architectures, and custom software built around clear business workflows."
      />

      {/* Alternating Spatial Service Modules */}
      <section className="relative py-16 sm:py-24 bg-[#030508] overflow-hidden">
        {/* Ambient volumetric glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-32 left-[8%] w-[460px] h-[460px] rounded-full bg-[#1769AA]/14 blur-[135px]" />
          <div className="absolute bottom-32 right-[8%] w-[420px] h-[420px] rounded-full bg-[#F36B21]/10 blur-[135px]" />
        </div>

        <Container className="relative z-10 space-y-10">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            const code = `MOD-0${idx + 1}`;
            return (
              <Reveal key={service.id}>
                <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/10 hover:border-[#5BB4F5]/45 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 overflow-hidden">
                  {/* Top holographic shimmer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/55 to-transparent opacity-40 group-hover:opacity-100 transition-opacity"
                  />

                  {/* Visual / Overview Block */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="relative p-7 rounded-2xl keep-dark bg-gradient-to-br from-[#101C33] via-[#0A1220] to-[#050810] border border-white/12 text-white space-y-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                      <div className="flex items-center justify-between">
                        <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1769AA]/35 to-[#0B1424] border border-[#5BB4F5]/35 flex items-center justify-center shadow-[0_0_20px_-4px_rgba(23,105,170,0.45)]">
                          <IconRenderer name={service.icon} className="w-6 h-6 text-[#F36B21]" />
                        </span>
                        <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#7CC4FA] tabular-nums">
                          {code} // 0{SERVICES.length}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl font-bold text-white">
                        {service.title}
                      </h2>
                      <p className="text-sm text-[#EAF4FB]/80 leading-relaxed">
                        {service.tagline}
                      </p>
                      <div className="pt-3 border-t border-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5BB4F5] mb-2.5">
                          Typical Use Cases
                        </p>
                        <ul className="space-y-2">
                          {service.useCases.slice(0, 3).map((uc) => (
                            <li key={uc} className="text-xs text-[#EAF4FB]/90 flex items-start gap-2.5">
                              <span
                                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F36B21] shadow-[0_0_6px_#F36B21] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{uc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Description & Capabilities */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-base text-[#EAF4FB]/80 leading-relaxed">
                      {service.overview}
                    </p>

                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#5BB4F5] mb-3.5 flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Core Capabilities</span>
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-sm text-[#EAF4FB]/90"
                          >
                            <span className="mt-0.5 w-5 h-5 rounded-lg bg-[#1769AA]/20 border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Button to={`/services/${service.slug}`} withArrow>
                        View Service Details
                      </Button>
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.slug)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7CC4FA] hover:text-[#F36B21] transition-colors"
                      >
                        <span>Discuss this service</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Container>
      </section>

      {/* How We Work Spatial Pipeline Strip */}
      <section className="relative py-16 bg-[#04060B] border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/35 to-transparent"
        />

        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5BB4F5]">
                Delivery Framework
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                How We Work
              </h2>
            </div>
            <Button to="/contact" variant="secondary" size="sm" withArrow>
              Start Discovery
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { num: '01', label: 'Discover' },
              { num: '02', label: 'Strategize' },
              { num: '03', label: 'Design' },
              { num: '04', label: 'Develop' },
              { num: '05', label: 'Deploy & Optimize' },
            ].map((step) => (
              <div
                key={step.num}
                className="p-4 rounded-2xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/10 hover:border-[#5BB4F5]/45 transition-colors space-y-1.5"
              >
                <span className="font-mono text-[11px] text-[#F36B21] block">{step.num}</span>
                <p className="text-sm font-display font-bold text-white">{step.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}