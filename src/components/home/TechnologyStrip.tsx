import { useRef } from 'react';
import { motion, useScroll, useVelocity, useSpring, useTransform } from 'motion/react';
import { BrainCircuit, Bot, Cpu, Workflow, CloudCog, Building2 } from 'lucide-react';
import { Container } from '../common/Container';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TECH_HIGHLIGHTS = [
  { label: 'Artificial Intelligence', icon: BrainCircuit },
  { label: 'Agentic AI', icon: Bot },
  { label: 'Machine Learning', icon: Cpu },
  { label: 'Intelligent Automation', icon: Workflow },
  { label: 'Cloud Technologies', icon: CloudCog },
  { label: 'Enterprise Solutions', icon: Building2 },
];

export function TechnologyStrip() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 40, stiffness: 300 });
  const velocityShift = useTransform(smoothVelocity, [-1800, 1800], [-36, 36]);

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      className="relative py-16 sm:py-20 bg-[#04060B] border-b border-white/10 overflow-hidden"
    >
      {/* Top holographic hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/35 to-transparent"
      />

      <Container className="mb-9 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1769AA]/12 border border-[#5BB4F5]/25 backdrop-blur-md mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5BB4F5] shadow-[0_0_8px_#5BB4F5]" />
          <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EAF4FB]">
            <span className="text-[#5BB4F5]">01 // </span>Core Intelligence
          </p>
        </div>
        <h2 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-white tracking-tight">
          Intelligence That Moves Businesses Forward.
        </h2>
      </Container>

      {reducedMotion ? (
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {TECH_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#0A111E]/90 border border-white/12 text-sm font-semibold text-white"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#1769AA]/20 border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </Container>
      ) : (
        <div
          className="space-y-4 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          {/* Row 1: Leftward */}
          <motion.div style={{ x: velocityShift }} className="w-full overflow-hidden">
            <div className="animate-marquee flex items-center gap-5">
              {[...TECH_HIGHLIGHTS, ...TECH_HIGHLIGHTS, ...TECH_HIGHLIGHTS].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={`r1-${item.label}-${idx}`} className="inline-flex items-center gap-5 shrink-0">
                    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 backdrop-blur-md border border-white/12 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] text-sm font-semibold text-white whitespace-nowrap">
                      <span className="w-7 h-7 rounded-lg bg-[#1769AA]/20 border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>{item.label}</span>
                    </div>
                    <span className="text-[#F36B21] text-sm drop-shadow-[0_0_8px_rgba(243,107,33,0.6)]" aria-hidden="true">✦</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Row 2: Opposite direction */}
          <motion.div style={{ x: velocityShift }} className="w-full overflow-hidden">
            <div className="animate-marquee-reverse flex items-center gap-5">
              {[...TECH_HIGHLIGHTS, ...TECH_HIGHLIGHTS, ...TECH_HIGHLIGHTS].reverse().map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={`r2-${item.label}-${idx}`} className="inline-flex items-center gap-5 shrink-0">
                    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#090F1B]/80 backdrop-blur-md border border-[#5BB4F5]/20 text-sm font-semibold text-[#EAF4FB] whitespace-nowrap">
                      <span className="w-7 h-7 rounded-lg bg-[#F36B21]/15 border border-[#F36B21]/30 text-[#F36B21] flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>{item.label}</span>
                    </div>
                    <span className="text-[#5BB4F5] text-sm drop-shadow-[0_0_8px_rgba(91,180,245,0.6)]" aria-hidden="true">✦</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}