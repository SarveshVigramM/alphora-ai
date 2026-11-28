import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cpu } from 'lucide-react';
import { Section } from '../common/Section';
import { DemoTag } from '../common/DemoTag';
import { TECH_CATEGORIES } from '../../data/techStack';
import { EASE_SMOOTH } from '../../animations/variants';

export function TechEcosystemSection() {
  const [activeCat, setActiveCat] = useState(TECH_CATEGORIES[0].id);
  const current = TECH_CATEGORIES.find((c) => c.id === activeCat) || TECH_CATEGORIES[0];

  return (
    <Section
      id="technology-ecosystem"
      chapterNumber="08"
      eyebrow="Technology"
      title="Powered by Modern Technologies."
      subtitle="A modular engineering stack spanning model inference, modern web interfaces, cloud infrastructure, and intelligent automation."
      className="relative bg-[#030508] overflow-hidden"
    >
      {/* Ambient volumetric glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/3 right-[10%] w-[420px] h-[420px] rounded-full bg-[#1769AA]/12 blur-[130px]" />
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#080D18]/90 backdrop-blur-xl border border-white/12 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)]"
          role="tablist"
          aria-label="Technology categories"
        >
          {TECH_CATEGORIES.map((cat) => {
            const active = cat.id === activeCat;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCat(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#1769AA] to-[#2684D1] text-white shadow-[0_6px_20px_-4px_rgba(23,105,170,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]'
                    : 'text-[#9CA3AF] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <DemoTag label="Proposed technology capabilities, pending confirmation" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: EASE_SMOOTH }}
          className="relative z-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] overflow-hidden"
        >
          {/* Top holographic shimmer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/60 to-transparent"
          />

          <p className="text-sm sm:text-base text-[#EAF4FB]/78 mb-6">{current.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {current.items.map((tech, idx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.25 }}
                className="group p-5 rounded-2xl bg-[#04060B]/85 border border-white/10 hover:border-[#5BB4F5]/50 hover:bg-[#0B1322] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-250"
              >
                <div className="flex items-center justify-between mb-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#1769AA] group-hover:to-[#F36B21] group-hover:text-white group-hover:border-transparent transition-all duration-250">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#5BB4F5]/80">
                    {current.label}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-white group-hover:text-[#7CC4FA] transition-colors">
                  {tech.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#9CA3AF] leading-relaxed">
                  {tech.role}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}