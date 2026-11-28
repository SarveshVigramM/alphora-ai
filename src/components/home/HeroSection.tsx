import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react';
import { Search, Database, Zap, Headphones, BarChart3, ChevronDown, ArrowUpRight, Cpu, Activity } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { WordReveal } from '../animations/WordReveal';
import { EASE_SMOOTH } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { Hero3DScene } from '../3d/Hero3DScene';

interface AgentNode {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  description: string;
  icon: typeof Search;
  xPct: number;
  yPct: number;
  svgX: number;
  svgY: number;
  duration: number;
  href: string;
}

const AGENT_NODES: AgentNode[] = [
  {
    id: 'research',
    code: 'AGT-01',
    label: 'Research Agent',
    shortLabel: 'Research',
    description: 'Gathers internal documentation and synthesizes structured source briefs.',
    icon: Search,
    xPct: 22,
    yPct: 17,
    svgX: 110,
    svgY: 78,
    duration: 5.5,
    href: '/services/agentic-ai-development',
  },
  {
    id: 'data',
    code: 'AGT-02',
    label: 'Data Agent',
    shortLabel: 'Data',
    description: 'Validates, transforms, and queries structured business datasets safely.',
    icon: Database,
    xPct: 78,
    yPct: 17,
    svgX: 390,
    svgY: 78,
    duration: 6.4,
    href: '/services/ai-machine-learning-solutions',
  },
  {
    id: 'automation',
    code: 'AGT-03',
    label: 'Automation Agent',
    shortLabel: 'Automation',
    description: 'Orchestrates multi-step tool actions and cross-system API handoffs.',
    icon: Zap,
    xPct: 20,
    yPct: 72,
    svgX: 100,
    svgY: 331,
    duration: 7.1,
    href: '/services/ai-automation',
  },
  {
    id: 'support',
    code: 'AGT-04',
    label: 'Customer Support Agent',
    shortLabel: 'Support',
    description: 'Resolves inquiries from verified knowledge bases with clean escalation.',
    icon: Headphones,
    xPct: 76,
    yPct: 72,
    svgX: 380,
    svgY: 331,
    duration: 6.0,
    href: '/services/ai-chatbots-conversational-ai',
  },
  {
    id: 'bi',
    code: 'AGT-05',
    label: 'Business Intelligence Agent',
    shortLabel: 'Intelligence',
    description: 'Monitors operational patterns and prepares concise decision summaries.',
    icon: BarChart3,
    xPct: 50,
    yPct: 85,
    svgX: 250,
    svgY: 391,
    duration: 7.6,
    href: '/services/enterprise-ai-solutions',
  },
];

const CORE_X = 250;
const CORE_Y = 230;

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const scrollY = useScrollPosition();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [isDesktopFine, setIsDesktopFine] = useState(false);
  const [particleCount, setParticleCount] = useState(20);
  const heroContainerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const checkEnv = () => {
      const coarse = window.matchMedia?.('(pointer: coarse)').matches;
      const wide = window.innerWidth >= 1024;
      setIsDesktopFine(!coarse && wide);
      setParticleCount(window.innerWidth < 768 ? 10 : 22);
    };
    checkEnv();
    window.addEventListener('resize', checkEnv);
    return () => window.removeEventListener('resize', checkEnv);
  }, []);

  const enableScrollPin = isDesktopFine && !reducedMotion;

  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ['start start', 'end end'],
  });

  // Scroll-driven transforms across 150vh pinned stage
  const headingOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.85, 0.45]);
  const headingY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const coreScale = useTransform(scrollYProgress, [0, 0.6, 1], [0.95, 1.06, 1.12]);
  const orbitExpand = useTransform(scrollYProgress, [0, 0.85], [0.82, 1.04]);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const coreShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const coreShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const nodesShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const nodesShiftY = useTransform(smoothY, [-1, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableScrollPin || !heroContainerRef.current) return;
    const rect = heroContainerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeNodeObj = AGENT_NODES.find((n) => n.id === hoveredNode);
  const showScrollCue = scrollY < 80;

  return (
    <section
      id="hero"
      ref={heroContainerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative gradient-dark-cinematic text-white ${
        enableScrollPin ? 'lg:min-h-[150vh]' : 'min-h-screen'
      }`}
    >
      <div
        className={`${
          enableScrollPin ? 'lg:sticky lg:top-0 lg:h-screen' : 'min-h-screen'
        } relative flex items-center pt-28 pb-20 lg:pt-24 lg:pb-16 overflow-hidden`}
      >
        {/* Spatial Architectural Grid + Radial Vignette */}
        <div
          className="absolute inset-0 bg-dot-grid-dark opacity-70 pointer-events-none"
          style={{
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 30%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Volumetric Iridescent Light Fields */}
        {!reducedMotion && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <motion.div
              animate={{ x: [0, 42, 0], y: [0, -28, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-32 right-[10%] w-[520px] h-[520px] rounded-full bg-[#1769AA]/22 blur-[120px]"
            />
            <motion.div
              animate={{ x: [0, -34, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-24 left-[5%] w-[460px] h-[460px] rounded-full bg-[#F36B21]/18 blur-[120px]"
            />
          </div>
        )}

        {/* Ambient Neural Dust Particles */}
        {!reducedMotion && (
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {Array.from({ length: particleCount }).map((_, idx) => {
              const left = `${(idx * 37 + 11) % 94}%`;
              const top = `${(idx * 53 + 7) % 88}%`;
              const dur = 9 + (idx % 6) * 1.6;
              const isOrange = idx % 4 === 0;
              return (
                <motion.span
                  key={idx}
                  style={{ left, top }}
                  animate={{ y: [0, -16, 0], opacity: [0.15, 0.55, 0.15] }}
                  transition={{
                    duration: dur,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (idx % 5) * 0.5,
                  }}
                  className={`absolute w-1 h-1 rounded-full ${
                    isOrange
                      ? 'bg-[#F36B21] shadow-[0_0_8px_#F36B21]'
                      : 'bg-[#5BB4F5] shadow-[0_0_8px_#5BB4F5]'
                  }`}
                />
              );
            })}
          </div>
        )}

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Spatial Command Typography & Actions */}
            <motion.div
              style={enableScrollPin ? { opacity: headingOpacity, y: headingY } : undefined}
              className="lg:col-span-6 space-y-6"
            >
              {/* Live Autonomous System Badge */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_SMOOTH }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full spatial-pill"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F36B21] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F36B21]" />
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#EAF4FB]">
                  Autonomous Agentic Architecture
                </span>
              </motion.div>

              <WordReveal
                as="h1"
                text="Building the Future with Agentic AI."
                highlightWords={['Agentic', 'AI.']}
                className="font-display text-[2.45rem] sm:text-5xl lg:text-[3.65rem] font-bold tracking-tight text-white leading-[1.08]"
              />

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: EASE_SMOOTH }}
                className="text-base sm:text-lg text-[#EAF4FB]/78 leading-relaxed max-w-xl"
              >
                Transforming businesses through intelligent AI systems, autonomous agents and next-generation automation. We engineer intelligent solutions that help businesses operate smarter, faster and better.
              </motion.p>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.38, ease: EASE_SMOOTH }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Button to="/services" size="lg" withArrow magnetic>
                  Explore Our Services
                </Button>
                <Button to="/contact" variant="outlineLight" size="lg">
                  Let&apos;s Build Together
                </Button>
              </motion.div>

              {/* Spatial Capability Telemetry Strip */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.52 }}
                className="pt-3 flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#EAF4FB]/80"
              >
                {['Multi-Agent Orchestration', 'Deterministic Guardrails', 'Enterprise Cloud & Edge'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  )
                )}
              </motion.div>
            </motion.div>

            {/* Right Column: Holographic Containment Stage + 3D WebGL Core */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <motion.div
                style={enableScrollPin ? { scale: coreScale } : undefined}
                className="relative mx-auto w-full max-w-[520px] aspect-[500/460] select-none"
              >
                {/* Volumetric Halo Rings behind the 3D Core */}
                <div
                  className="absolute inset-8 rounded-full border border-[#5BB4F5]/15 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-16 rounded-full border border-dashed border-[#F36B21]/20 pointer-events-none"
                  aria-hidden="true"
                />

                {/* 1. 3D WebGL Three.js Scene */}
                <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
                  <Hero3DScene className="w-full h-full" />
                </div>

                {/* 2. SVG Neural Conduit Overlay */}
                <motion.svg
                  viewBox="0 0 500 460"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 w-full h-full z-10 pointer-events-none"
                  aria-label="Interactive AI ecosystem diagram connecting central AI core to five specialized agents"
                  style={
                    enableScrollPin
                      ? { x: coreShiftX, y: coreShiftY }
                      : undefined
                  }
                >
                  <defs>
                    <radialGradient id="darkCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#1769AA" stopOpacity="0.38" />
                      <stop offset="60%" stopColor="#F36B21" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#030508" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="neuralBeam" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#5BB4F5" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#F36B21" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>

                  <circle cx={CORE_X} cy={CORE_Y} r="135" fill="url(#darkCoreGlow)" />

                  {AGENT_NODES.map((node, idx) => {
                    const ctrlX = (CORE_X + node.svgX) / 2 + (idx % 2 === 0 ? 18 : -18);
                    const ctrlY = (CORE_Y + node.svgY) / 2 - 12;
                    const pathD = `M ${CORE_X} ${CORE_Y} Q ${ctrlX} ${ctrlY} ${node.svgX} ${node.svgY}`;
                    const isHighlighted = hoveredNode === node.id;

                    return (
                      <g key={node.id}>
                        <motion.path
                          d={pathD}
                          stroke={isHighlighted ? 'url(#neuralBeam)' : '#5BB4F5'}
                          strokeOpacity={isHighlighted ? 1 : 0.35}
                          strokeWidth={isHighlighted ? 2.5 : 1.3}
                          strokeDasharray={isHighlighted ? undefined : '4 4'}
                          strokeLinecap="round"
                          initial={reducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.9, delay: 0.2 + idx * 0.08, ease: EASE_SMOOTH }}
                        />
                        {!reducedMotion && (
                          <circle
                            r={isHighlighted ? 4.5 : 3}
                            fill={isHighlighted ? '#F36B21' : '#7CC4FA'}
                          >
                            <animateMotion
                              dur={`${3.0 + idx * 0.45}s`}
                              repeatCount="indefinite"
                              path={pathD}
                            />
                          </circle>
                        )}
                      </g>
                    );
                  })}
                </motion.svg>

                {/* 3. Spatial Glass Agent Nodes */}
                <motion.div
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={
                    enableScrollPin
                      ? { x: nodesShiftX, y: nodesShiftY, scale: orbitExpand }
                      : undefined
                  }
                >
                  {AGENT_NODES.map((node, idx) => {
                    const Icon = node.icon;
                    const isActive = hoveredNode === node.id;

                    return (
                      <motion.div
                        key={node.id}
                        style={{
                          left: `${node.xPct}%`,
                          top: `${node.yPct}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.75 }}
                        animate={
                          reducedMotion
                            ? { opacity: 1, scale: 1 }
                            : {
                                opacity: 1,
                                scale: 1,
                                y: [0, -7, 0],
                              }
                        }
                        transition={
                          reducedMotion
                            ? { duration: 0.3 }
                            : {
                                opacity: { duration: 0.5, delay: 0.3 + idx * 0.08 },
                                scale: { duration: 0.5, delay: 0.3 + idx * 0.08 },
                                y: {
                                  duration: node.duration,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                  delay: idx * 0.4,
                                },
                              }
                        }
                        className="absolute pointer-events-auto"
                      >
                        <Link
                          to={node.href}
                          data-cursor="Open"
                          onMouseEnter={() => setHoveredNode(node.id)}
                          onMouseLeave={() => setHoveredNode(null)}
                          onFocus={() => setHoveredNode(node.id)}
                          onBlur={() => setHoveredNode(null)}
                          className={`group flex items-center gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl backdrop-blur-xl border transition-all duration-250 cursor-pointer ${
                            isActive
                              ? 'bg-[#0D1626]/95 border-[#F36B21] scale-105 shadow-[0_14px_32px_-6px_rgba(243,107,33,0.55),inset_0_1px_0_rgba(255,255,255,0.2)]'
                              : 'bg-[#080D18]/85 border-white/15 hover:border-[#5BB4F5]/70 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)]'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center transition-all ${
                              isActive
                                ? 'bg-gradient-to-br from-[#F36B21] to-[#FF8A47] text-white shadow-[0_0_12px_rgba(243,107,33,0.7)]'
                                : 'bg-[#1769AA]/30 border border-[#5BB4F5]/25 text-[#7CC4FA]'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                          <div className="flex flex-col text-left">
                            <span className="hidden sm:block font-mono text-[9px] uppercase tracking-wider text-[#5BB4F5]/80 leading-none mb-0.5">
                              {node.code}
                            </span>
                            <span className="text-[11px] sm:text-xs font-semibold text-white whitespace-nowrap leading-none">
                              <span className="sm:hidden">{node.shortLabel}</span>
                              <span className="hidden sm:inline">{node.label}</span>
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>

              {/* 4. Persistent Spatial Telemetry Console underneath the 3D Stage */}
              <div
                aria-live="polite"
                className="mt-4 w-full max-w-[520px] min-h-[76px]"
              >
                <AnimatePresence mode="wait">
                  {activeNodeObj ? (
                    <motion.div
                      key={activeNodeObj.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Link
                        to={activeNodeObj.href}
                        data-cursor="Open"
                        className="group px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-[#090F1C]/95 border border-[#F36B21]/60 shadow-[0_16px_36px_-10px_rgba(243,107,33,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] w-full block hover:border-[#F36B21] transition-all cursor-pointer backdrop-blur-xl"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#F36B21] flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#F36B21] animate-pulse" />
                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#F36B21]/15 text-[#FF9A62]">
                              {activeNodeObj.code}
                            </span>
                            <span>{activeNodeObj.label}</span>
                          </p>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#7CC4FA] group-hover:text-white font-medium">
                            <span>Inspect Architecture</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <p className="text-xs text-[#EAF4FB]/85 mt-1.5 leading-relaxed">
                          {activeNodeObj.description}
                        </p>
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle-telemetry"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.08] backdrop-blur-md flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-[#1769AA]/20 border border-[#5BB4F5]/25 flex items-center justify-center text-[#5BB4F5]">
                          <Cpu className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#EAF4FB]/90">
                            Neural Mesh Online · 5 Specialized Agents
                          </p>
                          <p className="text-xs text-[#9CA3AF]">
                            Hover or select any orbiting agent node to inspect capabilities.
                          </p>
                        </div>
                      </div>
                      <Activity className="w-4 h-4 text-[#5BB4F5]/70 shrink-0 hidden sm:block" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>

        {/* Scroll Cue */}
        <motion.div
          animate={{ opacity: showScrollCue ? 1 : 0, y: showScrollCue ? 0 : 10 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs text-[#EAF4FB]/70"
          aria-hidden="true"
        >
          <span className="font-mono tracking-[0.2em] uppercase text-[10px]">
            Scroll to explore
          </span>
          <div className="w-5 h-8 rounded-full border border-white/25 bg-white/[0.03] backdrop-blur-sm flex items-start justify-center p-1">
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-gradient-to-b from-[#5BB4F5] to-[#F36B21]"
            />
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-[#5BB4F5]/70" />
        </motion.div>
      </div>
    </section>
  );
}