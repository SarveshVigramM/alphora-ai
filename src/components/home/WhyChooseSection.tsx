import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Brain,
  Sliders,
  Layers,
  Award,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import * as THREE from 'three';
import { Section } from '../common/Section';
import { Button } from '../common/Button';
import { EASE_SMOOTH } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const PILLARS = [
  {
    id: 'ai-first',
    code: 'SPEC-01',
    title: 'AI-First Innovation',
    summary:
      'Every architecture starts with autonomous intelligence, semantic reasoning, and adaptive learning loops baked into the core—never bolted on as an afterthought.',
    highlights: [
      'Multi-agent orchestration & deterministic guardrails',
      'Continuous evaluation & telemetry pipelines',
      'Low-latency model routing across cloud & edge',
    ],
    icon: Brain,
  },
  {
    id: 'tailored',
    code: 'SPEC-02',
    title: 'Tailored Enterprise Fit',
    summary:
      'We engineer around your proprietary schemas, legacy APIs, and domain workflows so intelligent automation adapts to your team—not the reverse.',
    highlights: [
      'Custom RAG pipelines over private knowledge bases',
      'Deep ERP, CRM, and internal webhook connectors',
      'Role-based access & human-in-the-loop approvals',
    ],
    icon: Sliders,
  },
  {
    id: 'scalable',
    code: 'SPEC-03',
    title: 'Cloud-Native Scale',
    summary:
      'Modular microservices and containerized inference engines engineered to scale horizontally from pilot launch to millions of daily operations.',
    highlights: [
      'Auto-scaling stateless API & worker clusters',
      'Multi-region failover & zero-downtime releases',
      'Predictable token & compute cost governance',
    ],
    icon: Layers,
  },
  {
    id: 'quality',
    code: 'SPEC-04',
    title: 'Production Craftsmanship',
    summary:
      'Strict TypeScript contracts, automated regression suites, and clean spatial UI/UX ensure every release is resilient, maintainable, and intuitive.',
    highlights: [
      'End-to-end type safety & automated CI/CD gates',
      'Sub-second interface responsiveness at 60fps',
      'Complete architectural documentation & handover',
    ],
    icon: Award,
  },
  {
    id: 'velocity',
    code: 'SPEC-05',
    title: 'Rapid Iterative Delivery',
    summary:
      'Transparent weekly sprint milestones move your concept from interactive prototype to production deployment in weeks rather than quarters.',
    highlights: [
      'Working interactive sandboxes within sprint 1',
      'Live staging previews & async telemetry updates',
      'Agile scope refinement based on real user feedback',
    ],
    icon: Clock,
  },
  {
    id: 'security',
    code: 'SPEC-06',
    title: 'Zero-Trust Security',
    summary:
      'Enterprise data isolation, encrypted transit/storage, and strict zero-retention model policies keep your intellectual property protected.',
    highlights: [
      'VPC deployment & private model endpoints',
      'PII redaction & immutable audit logging',
      'SOC2-aligned engineering & secret management',
    ],
    icon: ShieldCheck,
  },
];

function HolographicCore3D({ activeIndex }: { activeIndex: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(activeIndex);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    indexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 200;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.6;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Inner pulsing orange octahedron core
    const coreGeo = new THREE.OctahedronGeometry(0.68, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf36b21,
      wireframe: true,
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Outer cyan geodesic shell
    const shellGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x5bb4f5,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    rootGroup.add(shellMesh);

    // Vertex nodes
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', shellGeo.getAttribute('position'));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x7cc4fa,
      size: 0.075,
      transparent: true,
      opacity: 0.95,
    });
    const shellPoints = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(shellPoints);

    // Orbital telemetry rings
    const ring1Geo = new THREE.TorusGeometry(1.95, 0.015, 12, 84);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x1769aa,
      transparent: true,
      opacity: 0.7,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.2, 0.012, 12, 84);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xf36b21,
      transparent: true,
      opacity: 0.5,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = -Math.PI / 5;
    rootGroup.add(ring2);

    const targetRot = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRot.y = nx * 0.6;
      targetRot.x = ny * 0.45;
    };
    const onPointerLeave = () => {
      targetRot.x = 0;
      targetRot.y = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 260;
      const h = container.clientHeight || 200;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    let rafId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const stepOffset = indexRef.current * 0.52;

      if (!reducedMotion) {
        coreMesh.rotation.y = t * 0.7 + stepOffset;
        coreMesh.rotation.x = t * 0.35;
        const pulse = 1 + Math.sin(t * 2.6) * 0.07;
        coreMesh.scale.set(pulse, pulse, pulse);

        shellMesh.rotation.y = -t * 0.25 - stepOffset * 0.5;
        shellMesh.rotation.z = t * 0.15;
        shellPoints.rotation.copy(shellMesh.rotation);

        ring1.rotation.z = t * 0.38;
        ring2.rotation.z = -t * 0.3;

        rootGroup.rotation.y += (targetRot.y - rootGroup.rotation.y) * 0.07;
        rootGroup.rotation.x += (targetRot.x - rootGroup.rotation.x) * 0.07;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D holographic core"
      className="w-full h-[190px] sm:h-[210px] cursor-grab active:cursor-grabbing"
    />
  );
}

export function WhyChooseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PILLARS[activeIdx];
  const ActiveIcon = current.icon;

  return (
    <Section
      id="why-alphoraa"
      chapterNumber="07"
      eyebrow="Why ALPHORAA"
      title="Engineered for Intelligence, Built for Scale."
      subtitle="Six foundational engineering pillars that separate production-grade AI architecture from fragile prototypes."
      className="relative bg-[#04060B] overflow-hidden"
    >
      {/* Ambient volumetric light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-[8%] w-[440px] h-[440px] rounded-full bg-[#1769AA]/14 blur-[130px]" />
        <div className="absolute bottom-12 right-[8%] w-[380px] h-[380px] rounded-full bg-[#F36B21]/12 blur-[130px]" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: 6 Spatial Selector Modules */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isActive = idx === activeIdx;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className={`group text-left p-5 rounded-2xl backdrop-blur-xl border transition-all duration-250 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-gradient-to-br from-[#101C33] via-[#0B1424] to-[#070B13] border-[#5BB4F5]/60 shadow-[0_16px_36px_-12px_rgba(23,105,170,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]'
                    : 'bg-[#080D18]/80 border-white/10 hover:border-white/25 hover:bg-[#0B1220]/90'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                      isActive
                        ? 'bg-gradient-to-br from-[#1769AA] to-[#F36B21] text-white border-transparent shadow-[0_6px_16px_-4px_rgba(243,107,33,0.5)]'
                        : 'bg-[#0B1424] border-white/10 text-[#7CC4FA] group-hover:border-[#5BB4F5]/35'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span
                    className={`font-mono text-[10px] tracking-[0.16em] uppercase ${
                      isActive ? 'text-[#F36B21] font-semibold' : 'text-[#9CA3AF]/70'
                    }`}
                  >
                    {pillar.code}
                  </span>
                </div>

                <div>
                  <h3
                    className={`font-display text-base font-bold transition-colors ${
                      isActive ? 'text-white' : 'text-[#EAF4FB]/90 group-hover:text-white'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Specification Console + 3D Holographic Core */}
        <div className="lg:col-span-6">
          <div className="relative h-full p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0E1728]/95 via-[#070B14]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.88),0_0_32px_-8px_rgba(23,105,170,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] flex flex-col justify-between overflow-hidden">
            {/* Top holographic shimmer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/75 to-transparent"
            />

            {/* 3D Holographic Core Stage */}
            <div className="relative mb-5 rounded-2xl bg-[#04060B]/80 border border-white/[0.08] overflow-hidden">
              <div className="absolute top-3 left-3.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 border border-white/10 backdrop-blur-md">
                <Sparkles className="w-3 h-3 text-[#F36B21]" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#7CC4FA]">
                  3D Neural Core · {current.code}
                </span>
              </div>
              <HolographicCore3D activeIndex={activeIdx} />
            </div>

            {/* Active Pillar Telemetry */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#1769AA]/20 border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center">
                    <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {current.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#EAF4FB]/80 leading-relaxed">
                  {current.summary}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#EAF4FB]/90">
                      <CheckCircle2
                        className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 mt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-[#9CA3AF]">
                Architecture Standard {activeIdx + 1} of {PILLARS.length}
              </span>
              <Button to="/contact" size="sm" withArrow>
                Discuss Architecture
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}