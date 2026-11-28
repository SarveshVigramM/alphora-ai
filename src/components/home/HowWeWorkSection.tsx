import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Compass, Map, PenTool, Code2, Rocket, CheckCircle2 } from 'lucide-react';
import { Section } from '../common/Section';
import { EASE_SMOOTH } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const PROCESS_STEPS = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    icon: Compass,
    summary: 'Audit operational workflows, data readiness, security boundaries, and high-friction manual handoffs.',
    deliverables: ['Workflow map & pain-point brief', 'Data & API readiness assessment', 'Feasibility & risk framing'],
  },
  {
    id: 'strategize',
    number: '02',
    title: 'Strategize',
    icon: Map,
    summary: 'Select the right blend of Agentic AI, machine learning, or deterministic automation with clear guardrails.',
    deliverables: ['System architecture blueprint', 'Model & tool boundary plan', 'Phased delivery roadmap'],
  },
  {
    id: 'design',
    number: '03',
    title: 'Design',
    icon: PenTool,
    summary: 'Craft intuitive interfaces, human-in-the-loop review queues, and structured data schemas.',
    deliverables: ['Interactive UI prototypes', 'JSON schema & API contracts', 'Accessibility & UX review'],
  },
  {
    id: 'develop',
    number: '04',
    title: 'Develop',
    icon: Code2,
    summary: 'Engineer modular services, agent orchestrators, automated evaluation suites, and clean web applications.',
    deliverables: ['Full-stack software & agent code', 'Scenario evaluation tests', 'Staging environment demos'],
  },
  {
    id: 'deploy',
    number: '05',
    title: 'Deploy & Optimize',
    icon: Rocket,
    summary: 'Launch safely with observability logs, exception routing, and iterative refinement as usage grows.',
    deliverables: ['Production CI/CD deployment', 'Logging & monitoring setup', 'Post-launch tuning cycles'],
  },
];

export function HowWeWorkSection() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  const current = PROCESS_STEPS[activeStep];
  const CurrentIcon = current.icon;

  return (
    <Section
      id="how-we-work"
      chapterNumber="09"
      eyebrow="Process"
      title="From Business Challenges to Intelligent Solutions."
      subtitle="A structured five-stage engineering process built for transparency, safety, and maintainable delivery."
      className="relative bg-[#04060B] overflow-hidden"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-35"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 25%, transparent 100%)',
        }}
      />

      <div ref={containerRef} className="relative z-10">
        {/* Desktop Horizontal Spatial Pipeline */}
        <div className="hidden lg:block">
          <div className="relative mb-10 pt-4">
            <div className="absolute top-[52px] left-[8%] right-[8%] h-[2px] bg-white/10 rounded-full" aria-hidden="true" />
            <motion.div
              aria-hidden="true"
              style={{
                scaleX: reducedMotion ? 1 : lineScale,
                transformOrigin: 'left',
              }}
              className="absolute top-[52px] left-[8%] right-[8%] h-[2px] rounded-full bg-gradient-to-r from-[#5BB4F5] via-[#1769AA] to-[#F36B21] shadow-[0_0_12px_rgba(91,180,245,0.6)]"
            />

            <div className="relative grid grid-cols-5 gap-4">
              {PROCESS_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = idx === activeStep;
                const isReached = idx <= activeStep;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className="group flex flex-col items-center text-center cursor-pointer focus-visible:rounded-xl p-2"
                  >
                    <div
                      className={`relative w-13 h-13 rounded-2xl flex items-center justify-center transition-all duration-300 border backdrop-blur-xl ${
                        isActive
                          ? 'bg-gradient-to-br from-[#F36B21] to-[#FF8A47] text-white border-white/30 scale-110 shadow-[0_12px_28px_-4px_rgba(243,107,33,0.6)]'
                          : isReached
                          ? 'bg-gradient-to-br from-[#1769AA] to-[#123B60] text-white border-[#5BB4F5]/40 shadow-[0_0_16px_rgba(23,105,170,0.4)]'
                          : 'bg-[#090E1A]/90 text-[#7CC4FA] border-white/12 group-hover:border-[#5BB4F5]/60 group-hover:text-white group-hover:scale-105'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`mt-4 font-display text-3xl font-extrabold tabular-nums leading-none transition-all duration-300 ${
                        isActive
                          ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#F36B21] via-[#FF8533] to-[#FF9E66] drop-shadow-[0_2px_12px_rgba(243,107,33,0.45)] scale-110'
                          : isReached
                          ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#5BB4F5] to-[#1769AA]'
                          : 'text-white/30 group-hover:text-[#7CC4FA] group-hover:scale-105'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`mt-1.5 font-display text-sm font-bold transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-[#EAF4FB]/70 group-hover:text-white'
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              className="relative p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] grid grid-cols-12 gap-8 items-center overflow-hidden"
            >
              {/* Top holographic shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F36B21]/70 to-transparent"
              />

              <div className="col-span-7 space-y-3.5">
                <div className="flex items-center gap-3.5">
                  <span className="w-12 h-12 rounded-2xl bg-[#0B1424] border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center shadow-[0_0_20px_-4px_rgba(23,105,170,0.45)]">
                    <CurrentIcon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F36B21] font-semibold">
                      PHASE {current.number} // EXECUTION PROTOCOL
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                      {current.title}
                    </h3>
                  </div>
                </div>
                <p className="text-base text-[#EAF4FB]/80 leading-relaxed">
                  {current.summary}
                </p>
              </div>

              <div className="col-span-5 p-6 rounded-2xl bg-[#04060B]/80 border border-white/10 space-y-3 shadow-inner">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5BB4F5]">
                  Verified Deliverables
                </p>
                {current.deliverables.map((del) => (
                  <p key={del} className="text-sm text-[#EAF4FB]/90 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{del}</span>
                  </p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden relative pl-8 space-y-6">
          <div className="absolute left-3.5 top-3 bottom-3 w-0.5 bg-white/10" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: reducedMotion ? 1 : scrollYProgress,
              transformOrigin: 'top',
            }}
            className="absolute left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#5BB4F5] to-[#F36B21]"
          />

          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="relative p-5 rounded-2xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/12 shadow-lg"
              >
                <span className="absolute -left-[29px] top-6 w-7 h-7 rounded-lg bg-gradient-to-br from-[#1769AA] to-[#F36B21] text-white flex items-center justify-center shadow-[0_0_12px_rgba(243,107,33,0.4)]">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F36B21] font-semibold">
                  Phase {step.number}
                </p>
                <h3 className="font-display text-lg font-bold text-white mt-0.5">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#EAF4FB]/80 leading-relaxed">
                  {step.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}