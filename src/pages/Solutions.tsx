import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { IconRenderer } from '../components/common/IconRenderer';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { INDUSTRIES } from '../data/industries';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Solutions() {
  useDocumentMeta(
    'Industry AI Solutions',
    'Explore potential AI applications and operational workflow solutions across 8 key industries.'
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]}
        title="AI Solutions Across Industries"
        subtitle="Sector-specific operational challenges and potential AI applications—presented as exploratory capabilities rather than claimed results."
      />

      <section className="relative py-16 sm:py-24 bg-[#030508] overflow-hidden">
        {/* Ambient volumetric glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-24 right-[10%] w-[460px] h-[460px] rounded-full bg-[#1769AA]/14 blur-[135px]" />
          <div className="absolute bottom-24 left-[8%] w-[400px] h-[400px] rounded-full bg-[#F36B21]/10 blur-[135px]" />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES.map((industry, idx) => (
              <article
                key={industry.id}
                className="group relative p-7 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-xl border border-white/10 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-[#5BB4F5]/50 hover:shadow-[0_24px_54px_-14px_rgba(23,105,170,0.32),0_0_24px_-6px_rgba(243,107,33,0.18)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Top holographic shimmer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3.5">
                      <span className="w-12 h-12 rounded-2xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#1769AA] group-hover:to-[#F36B21] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                        <IconRenderer name={industry.icon} className="w-5 h-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-bold text-white group-hover:text-[#7CC4FA] transition-colors">
                          {industry.name}
                        </h2>
                        <p className="font-mono text-[11px] text-[#9CA3AF]">
                          Potential AI applications
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#5BB4F5]/75 shrink-0">
                      SEC-0{idx + 1}
                    </span>
                  </div>

                  <p className="text-sm text-[#EAF4FB]/78 leading-relaxed mb-5">
                    {industry.overview}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
                    <div className="p-3.5 rounded-2xl bg-[#04060B]/75 border border-white/[0.06]">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F36B21] mb-2">
                        Challenges
                      </p>
                      <ul className="space-y-1.5">
                        {industry.challenges.slice(0, 2).map((ch) => (
                          <li key={ch} className="text-xs text-[#EAF4FB]/90 leading-snug flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#F36B21] shrink-0" aria-hidden="true" />
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#04060B]/75 border border-white/[0.06]">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5BB4F5] mb-2">
                        Potential AI Uses
                      </p>
                      <ul className="space-y-1.5">
                        {industry.potentialApplications.slice(0, 2).map((app) => (
                          <li key={app} className="text-xs text-[#9CA3AF] leading-snug flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#5BB4F5] shrink-0" aria-hidden="true" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.07]">
                  <Link
                    to={`/solutions/${industry.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7CC4FA] group-hover:text-[#F36B21] transition-colors"
                  >
                    <span>Explore {industry.name} Solutions</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}