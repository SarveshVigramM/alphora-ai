import { Compass, Eye } from 'lucide-react';
import { Section } from '../common/Section';
import { Button } from '../common/Button';
import { DemoTag } from '../common/DemoTag';
import { Reveal } from '../animations/Reveal';
import { AgentIdCard } from '../motion/AgentIdCard';
import { slideLeft, slideRight } from '../../animations/variants';
import { SITE_CONFIG } from '../../data/config';

export function AboutSection() {
  return (
    <Section id="about" className="relative bg-[#030508] overflow-hidden">
      {/* Ambient volumetric glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/3 right-[5%] w-[420px] h-[420px] rounded-full bg-[#1769AA]/14 blur-[130px]" />
        <div className="absolute bottom-10 left-[8%] w-[360px] h-[360px] rounded-full bg-[#F36B21]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left: Copy + Mission/Vision */}
        <Reveal variants={slideLeft} className="lg:col-span-6 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1769AA]/12 border border-[#5BB4F5]/25 backdrop-blur-md mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5BB4F5] shadow-[0_0_8px_#5BB4F5]" />
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EAF4FB]">
                <span className="text-[#5BB4F5]">02 // </span>About
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.45rem] font-bold tracking-tight text-white leading-[1.16]">
              Beyond Traditional Technology. Into Intelligent Possibilities.
            </h2>
          </div>

          <p className="text-base sm:text-lg text-[#EAF4FB]/78 leading-relaxed">
            At ALPHORAA AI INNOVATIONS, we believe the future of technology lies in intelligent systems that can understand, adapt and act. We focus on building innovative AI-powered solutions that simplify complex operations, automate workflows and unlock new possibilities for businesses.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="group p-5 rounded-2xl bg-gradient-to-br from-[#0D1524]/90 to-[#060911]/95 backdrop-blur-xl border border-white/10 hover:border-[#5BB4F5]/45 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center group-hover:bg-[#1769AA] group-hover:text-white transition-colors">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#5BB4F5]/70">
                  DIR-01
                </span>
              </div>
              <h3 className="font-display text-base font-semibold text-white">
                {SITE_CONFIG.mission.title}
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {SITE_CONFIG.mission.body}
              </p>
            </div>

            <div className="group p-5 rounded-2xl bg-gradient-to-br from-[#0D1524]/90 to-[#060911]/95 backdrop-blur-xl border border-white/10 hover:border-[#F36B21]/45 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded-xl bg-[#0B1424] border border-[#F36B21]/25 text-[#F36B21] flex items-center justify-center group-hover:bg-[#F36B21] group-hover:text-white transition-colors">
                  <Eye className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#F36B21]/70">
                  DIR-02
                </span>
              </div>
              <h3 className="font-display text-base font-semibold text-white">
                {SITE_CONFIG.vision.title}
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {SITE_CONFIG.vision.body}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Button to="/about" variant="secondary" withArrow>
              Learn More
            </Button>
          </div>
        </Reveal>

        {/* Right: Holographic 3D AI Agent ID Pass Chamber */}
        <Reveal variants={slideRight} className="lg:col-span-6">
          <div className="relative p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0E1728]/92 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85),0_0_32px_-8px_rgba(23,105,170,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden">
            {/* Top holographic beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/70 to-transparent"
            />
            {/* Corner reticles */}
            <span className="absolute top-3 left-3.5 font-mono text-[10px] text-[#5BB4F5]/40 select-none" aria-hidden="true">+</span>
            <span className="absolute top-3 right-3.5 font-mono text-[10px] text-[#5BB4F5]/40 select-none" aria-hidden="true">+</span>
            <span className="absolute bottom-3 left-3.5 font-mono text-[10px] text-[#5BB4F5]/40 select-none" aria-hidden="true">+</span>
            <span className="absolute bottom-3 right-3.5 font-mono text-[10px] text-[#5BB4F5]/40 select-none" aria-hidden="true">+</span>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7CC4FA]">
                Interactive Agent Pass
              </p>
              <DemoTag label="Demo pass — tilt & click to flip" />
            </div>
            <AgentIdCard />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}