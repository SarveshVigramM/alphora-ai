import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '../common/Section';
import { CoverArtwork } from '../common/CoverArtwork';
import { DemoTag } from '../common/DemoTag';
import { PROJECTS } from '../../data/projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_SMOOTH } from '../../animations/variants';
import type { ProjectCategory } from '../../types';

const FILTER_OPTIONS: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Agentic AI',
  'AI & ML',
  'Automation',
  'Web Applications',
  'Enterprise Solutions',
];

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<'All Projects' | ProjectCategory>('All Projects');
  const reducedMotion = useReducedMotion();

  const filtered =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <Section
      id="portfolio"
      chapterNumber="06"
      eyebrow="Work"
      title="Turning Intelligent Ideas Into Real-World Solutions."
      subtitle="Illustrative architecture blueprints and demo case studies showing how AI systems can solve operational bottlenecks. No fabricated client names or unverified metrics."
      className="relative bg-[#030508] overflow-hidden"
    >
      {/* Spatial Category Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 mb-10"
        role="group"
        aria-label="Filter projects by category"
      >
        {FILTER_OPTIONS.map((cat) => {
          const active = activeFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              aria-pressed={active}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#1769AA] to-[#2684D1] text-white border border-[#5BB4F5]/40 shadow-[0_8px_20px_-4px_rgba(23,105,170,0.55)]'
                  : 'bg-white/[0.03] text-[#9CA3AF] border border-white/10 hover:border-[#5BB4F5]/45 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="p-12 rounded-3xl bg-[#080D18]/90 border border-white/12 text-center backdrop-blur-xl">
          <p className="text-base font-medium text-white">
            No demo projects match the selected category.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('All Projects')}
            className="mt-3 text-sm font-semibold text-[#5BB4F5] hover:text-[#F36B21] transition-colors cursor-pointer"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group relative rounded-3xl bg-gradient-to-b from-[#0D1524]/95 to-[#060911]/98 backdrop-blur-xl border border-white/10 overflow-hidden shadow-[0_20px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-[#5BB4F5]/50 hover:shadow-[0_24px_54px_-14px_rgba(23,105,170,0.32),0_0_24px_-6px_rgba(243,107,33,0.16)] transition-all duration-300 flex flex-col"
              >
                <Link
                  to={`/portfolio/${project.slug}`}
                  data-cursor="View"
                  className="relative block h-44 overflow-hidden border-b border-white/[0.08]"
                >
                  <motion.div
                    initial={reducedMotion ? false : { scale: 1.14 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.75, ease: EASE_SMOOTH }}
                    className="w-full h-full"
                  >
                    <CoverArtwork
                      variant={project.coverVariant}
                      label={`${project.title} abstract illustration`}
                    />
                  </motion.div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF] mb-3">
                      <DemoTag label="Demo case study" />
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className="font-mono text-[11px] text-[#7CC4FA]">{project.industry}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#7CC4FA] transition-colors leading-snug">
                      <Link to={`/portfolio/${project.slug}`} data-cursor="View">
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm text-[#9CA3AF] leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-[#EAF4FB]/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      data-cursor="View"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7CC4FA] group-hover:text-[#F36B21] transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </Section>
  );
}