import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '../common/Section';
import { IconRenderer } from '../common/IconRenderer';
import { Card3DTilt } from '../3d/Card3DTilt';
import { SERVICES } from '../../data/services';
import { fadeUp } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ServicesSection() {
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="services"
      chapterNumber="03"
      eyebrow="Services"
      title="Intelligent Services. Measurable Impact."
      subtitle="Modular engineering capabilities spanning autonomous agents, custom machine learning, resilient automation, and modern web software."
      className="relative bg-[#04060B] overflow-hidden"
    >
      {/* Ambient volumetric backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -right-40 w-[480px] h-[480px] rounded-full bg-[#1769AA]/12 blur-[130px]" />
        <div className="absolute bottom-1/4 -left-40 w-[440px] h-[440px] rounded-full bg-[#F36B21]/10 blur-[130px]" />
      </div>

      {/* Desktop: Sticky Stacking Spatial Modules | Mobile: Vertical Stack */}
      <div className="relative z-10 space-y-6 lg:space-y-8">
        {SERVICES.map((service, index) => {
          const numStr = `0${index + 1}`;
          const stickyTopPx = 96 + (index % 4) * 14;

          return (
            <motion.div
              key={service.id}
              variants={fadeUp}
              initial={reducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              style={reducedMotion ? undefined : { top: `${stickyTopPx}px` }}
              className="lg:sticky"
            >
              <Card3DTilt maxTilt={4} className="rounded-3xl">
                <Link
                  to={`/services/${service.slug}`}
                  data-cursor="Open"
                  className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-[#0D1422]/95 via-[#070B13]/95 to-[#04060B]/98 backdrop-blur-xl border border-white/10 shadow-[0_22px_50px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-[#5BB4F5]/50 hover:shadow-[0_28px_60px_-14px_rgba(23,105,170,0.35),0_0_24px_-6px_rgba(243,107,33,0.18),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 overflow-hidden"
                >
                  {/* Top holographic shimmer hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/40 to-transparent opacity-60 group-hover:via-[#F36B21]/80 group-hover:opacity-100 transition-all duration-300"
                  />

                  {/* Left: Kinetic Index + Luminous Icon Chamber */}
                  <div className="lg:col-span-4 flex items-center gap-5 sm:gap-6">
                    <span
                      className="font-display text-5xl sm:text-6xl font-bold leading-none tabular-nums outlined-digit select-none"
                      aria-hidden="true"
                    >
                      {numStr}
                    </span>
                    <div className="relative w-14 h-14 rounded-2xl bg-[#0B1424] border border-[#5BB4F5]/25 text-[#7CC4FA] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#1769AA] group-hover:to-[#F36B21] group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_0_24px_rgba(243,107,33,0.45)] group-hover:scale-105">
                      <IconRenderer name={service.icon} className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Middle: Module Metadata + Title + Capabilities */}
                  <div className="lg:col-span-6 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5BB4F5]/80">
                        MOD-{numStr}
                      </span>
                      <span className="h-[1px] w-6 bg-white/15" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                        Enterprise Core
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#7CC4FA] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <div className="pt-1.5 flex flex-wrap gap-2">
                      {service.capabilities.slice(0, 2).map((cap) => (
                        <span
                          key={cap}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs text-[#EAF4FB]/85"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] shadow-[0_0_6px_#F36B21]" aria-hidden="true" />
                          <span>{cap}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Tactical Action Pill */}
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-semibold text-[#7CC4FA] group-hover:bg-[#F36B21] group-hover:border-[#F36B21] group-hover:text-white group-hover:shadow-[0_8px_22px_-4px_rgba(243,107,33,0.5)] transition-all duration-250 whitespace-nowrap">
                      <span>Explore</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Card3DTilt>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}