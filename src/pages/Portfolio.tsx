import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, LayoutGrid, List, Search } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { CoverArtwork } from '../components/common/CoverArtwork';
import { DemoTag } from '../components/common/DemoTag';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { PROJECTS } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ProjectCategory, ProjectItem } from '../types';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const CATEGORIES: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Agentic AI',
  'AI & ML',
  'Automation',
  'Web Applications',
  'Enterprise Solutions',
];

export default function Portfolio() {
  useDocumentMeta(
    'Portfolio & Demo Case Studies',
    'Illustrative AI architecture blueprints and demo case studies across industries.'
  );

  const reducedMotion = useReducedMotion();
  const [category, setCategory] = useState<'All Projects' | ProjectCategory>('All Projects');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [hoveredItem, setHoveredItem] = useState<ProjectItem | null>(null);

  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const springX = useSpring(cursorX, { stiffness: 260, damping: 24 });
  const springY = useSpring(cursorY, { stiffness: 260, damping: 24 });

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    cursorX.set(e.clientX + 24);
    cursorY.set(e.clientY - 70);
  };

  const filtered = PROJECTS.filter((proj) => {
    const matchesCat = category === 'All Projects' || proj.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      proj.title.toLowerCase().includes(q) ||
      proj.industry.toLowerCase().includes(q) ||
      proj.shortDescription.toLowerCase().includes(q) ||
      proj.techStack.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
        title="Turning Intelligent Ideas Into Real-World Solutions"
        subtitle="Demo case studies illustrating architecture, workflow design, and intended outcomes—without invented client names or unverified statistics."
        demoLabel="Demo case studies"
      />

      <section className="relative py-14 sm:py-24 bg-[#030508] overflow-hidden">
        {/* Ambient volumetric glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-28 right-[10%] w-[460px] h-[460px] rounded-full bg-[#1769AA]/14 blur-[135px]" />
          <div className="absolute bottom-28 left-[8%] w-[400px] h-[400px] rounded-full bg-[#F36B21]/10 blur-[135px]" />
        </div>

        <Container className="relative z-10">
          {/* Spatial Filter + Search + View Switcher Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#080D18]/90 backdrop-blur-xl border border-white/12 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)]"
              role="group"
              aria-label="Filter projects"
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#1769AA] to-[#2684D1] text-white shadow-[0_6px_20px_-4px_rgba(23,105,170,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]'
                        : 'text-[#9CA3AF] hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 lg:w-64">
                <Search
                  className="w-4 h-4 text-[#5BB4F5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="portfolio-search" className="sr-only">
                  Search demo case studies
                </label>
                <input
                  id="portfolio-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search title, industry..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080D18]/90 backdrop-blur-xl border border-white/12 text-sm text-white placeholder:text-[#9CA3AF]/70 focus:border-[#5BB4F5] focus:bg-[#0B1220] focus:outline-none transition-colors"
                />
              </div>

              <div
                className="inline-flex items-center p-1 rounded-xl bg-[#080D18]/90 backdrop-blur-xl border border-white/12"
                role="group"
                aria-label="Toggle layout view"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Grid view"
                  className={`p-2 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#1769AA] text-white shadow-[0_4px_12px_rgba(23,105,170,0.5)]'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  aria-label="Index list view"
                  className={`p-2 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#1769AA] text-white shadow-[0_4px_12px_rgba(23,105,170,0.5)]'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-12 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 border border-white/10 text-center space-y-3">
              <p className="text-base font-medium text-white">
                No demo case studies matched your search or filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All Projects');
                  setQuery('');
                }}
                className="text-sm font-semibold text-[#7CC4FA] hover:text-[#F36B21] transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.24 }}
                    className="group relative rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-xl border border-white/10 overflow-hidden shadow-[0_18px_44px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-[#5BB4F5]/50 hover:shadow-[0_24px_54px_-14px_rgba(23,105,170,0.32),0_0_24px_-6px_rgba(243,107,33,0.18)] transition-all duration-300 flex flex-col"
                  >
                    {/* Top holographic hairline */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-8 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    />

                    <Link
                      to={`/portfolio/${project.slug}`}
                      data-cursor="View"
                      className="block h-44 overflow-hidden border-b border-white/[0.08]"
                    >
                      <CoverArtwork variant={project.coverVariant} label={project.title} />
                    </Link>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
                            <DemoTag label="Demo case study" />
                            <span aria-hidden="true">·</span>
                            <span className="text-[#7CC4FA]">{project.industry}</span>
                          </div>
                          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#5BB4F5]/75">
                            ARC-0{idx + 1}
                          </span>
                        </div>

                        <h2 className="font-display text-lg font-bold text-white group-hover:text-[#7CC4FA] transition-colors">
                          <Link to={`/portfolio/${project.slug}`} data-cursor="View">
                            {project.title}
                          </Link>
                        </h2>

                        <p className="mt-2.5 text-sm text-[#EAF4FB]/78 leading-relaxed">
                          {project.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-[#9CA3AF]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/[0.07]">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          data-cursor="View"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7CC4FA] group-hover:text-[#F36B21] transition-colors"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Hover Image-Reveal Index List */
            <div
              onMouseMove={handleListMouseMove}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative divide-y divide-white/10 border border-white/10 bg-gradient-to-br from-[#0D1524]/95 to-[#060911]/98 backdrop-blur-xl rounded-3xl px-6 sm:px-8 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.85)]"
            >
              {filtered.map((project, idx) => (
                <Link
                  key={project.id}
                  to={`/portfolio/${project.slug}`}
                  data-cursor="View"
                  onMouseEnter={() => setHoveredItem(project)}
                  onFocus={() => setHoveredItem(project)}
                  onBlur={() => setHoveredItem(null)}
                  className="group py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono text-xs text-[#F36B21] tabular-nums shrink-0 mt-1 sm:mt-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 transition-transform duration-200 group-hover:translate-x-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF] mb-1">
                        <DemoTag label="Demo case study" />
                        <span aria-hidden="true">·</span>
                        <span className="text-[#7CC4FA]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.industry}</span>
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#7CC4FA] transition-colors">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#7CC4FA] group-hover:text-[#F36B21] sm:opacity-0 sm:-translate-x-2 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 transition-all duration-200 shrink-0">
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </Link>
              ))}

              {/* Floating Cursor Cover Preview (Desktop only) */}
              {!reducedMotion && hoveredItem && (
                <motion.div
                  aria-hidden="true"
                  style={{ left: springX, top: springY }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="hidden lg:block fixed z-30 w-64 h-40 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_24px_rgba(23,105,170,0.4)] border border-[#5BB4F5]/40 pointer-events-none"
                >
                  <CoverArtwork variant={hoveredItem.coverVariant} />
                </motion.div>
              )}
            </div>
          )}
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}