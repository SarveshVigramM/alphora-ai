import { Compass, Eye, ShieldCheck, Cpu, Workflow, UserCheck } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { SITE_CONFIG } from '../data/config';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function About() {
  useDocumentMeta(
    'About ALPHORAA AI INNOVATIONS',
    'Learn about our focus on Agentic AI, practical automation, and human-aligned software architecture.'
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        title="Beyond Traditional Technology. Into Intelligent Possibilities."
        subtitle="At ALPHORAA AI INNOVATIONS, we engineer intelligent AI systems, autonomous agents, and resilient software workflows."
      />

      <section className="relative py-16 sm:py-24 bg-[#030508] overflow-hidden">
        {/* Ambient volumetric glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-24 right-[10%] w-[440px] h-[440px] rounded-full bg-[#1769AA]/14 blur-[130px]" />
          <div className="absolute bottom-24 left-[8%] w-[380px] h-[380px] rounded-full bg-[#F36B21]/10 blur-[130px]" />
        </div>

        <Container className="relative z-10 space-y-20">
          {/* Core Philosophy & Directives */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1769AA]/12 border border-[#5BB4F5]/25 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5BB4F5] shadow-[0_0_8px_#5BB4F5]" />
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EAF4FB]">
                  <span className="text-[#5BB4F5]">01 // </span>Who We Are
                </p>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-white leading-[1.16]">
                Engineering Systems That Understand, Adapt, and Act
              </h2>

              <p className="text-base text-[#EAF4FB]/80 leading-relaxed">
                At ALPHORAA AI INNOVATIONS, we believe the future of technology lies in intelligent systems that can understand, adapt and act. We focus on building innovative AI-powered solutions that simplify complex operations, automate workflows and unlock new possibilities for businesses.
              </p>

              <p className="text-base text-[#9CA3AF] leading-relaxed">
                Rather than chasing hype, we pair foundational AI capabilities with disciplined software engineering—typed APIs, evaluation harnesses, permission boundaries, and clear human-in-the-loop controls.
              </p>

              <div className="pt-2">
                <div className="inline-flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-gradient-to-br from-[#0E1728]/95 to-[#060911]/98 backdrop-blur-xl border border-white/12 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1769AA]/30 to-[#0B1424] border border-[#F36B21]/35 text-[#F36B21] flex items-center justify-center">
                    <UserCheck className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{SITE_CONFIG.founder.name}</p>
                    <p className="font-mono text-[11px] text-[#7CC4FA]">
                      {SITE_CONFIG.founder.role} · {SITE_CONFIG.companyName}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Mission Card */}
              <div className="group relative p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 backdrop-blur-xl border border-white/10 hover:border-[#5BB4F5]/45 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center group-hover:bg-[#1769AA] group-hover:text-white transition-colors">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#5BB4F5]/75">
                    DIR-01
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {SITE_CONFIG.mission.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {SITE_CONFIG.mission.body}
                </p>
              </div>

              {/* Vision Card */}
              <div className="group relative p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 backdrop-blur-xl border border-white/10 hover:border-[#F36B21]/45 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-xl bg-[#0B1424] border border-[#F36B21]/25 text-[#F36B21] flex items-center justify-center group-hover:bg-[#F36B21] group-hover:text-white transition-colors">
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#F36B21]/80">
                    DIR-02
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {SITE_CONFIG.vision.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {SITE_CONFIG.vision.body}
                </p>
              </div>
            </div>
          </div>

          {/* Operating Principles */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1769AA]/12 border border-[#5BB4F5]/25 backdrop-blur-md mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] shadow-[0_0_8px_#F36B21]" />
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EAF4FB]">
                  <span className="text-[#5BB4F5]">02 // </span>Engineering Standards
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                How We Approach Every Build
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  code: 'PRINCIPLE-01',
                  icon: ShieldCheck,
                  title: 'Safety & Human Oversight',
                  body: 'Clear permissions, structured tool schemas, and explicit review gates ensure autonomous capabilities remain accountable.',
                },
                {
                  code: 'PRINCIPLE-02',
                  icon: Workflow,
                  title: 'Workflow-First Scoping',
                  body: 'We start by mapping real operational handoffs so AI integrates naturally into existing team routines.',
                },
                {
                  code: 'PRINCIPLE-03',
                  icon: Cpu,
                  title: 'Maintainable Foundations',
                  body: 'Clean TypeScript and Python codebases, modular APIs, and documented architectures built for long-term ownership.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group relative p-7 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-xl border border-white/10 hover:border-[#5BB4F5]/45 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 space-y-4 overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="flex items-center justify-between">
                      <span className="w-11 h-11 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#1769AA] group-hover:to-[#F36B21] group-hover:text-white group-hover:border-transparent transition-all">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#9CA3AF]/75">
                        {item.code}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#9CA3AF] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}