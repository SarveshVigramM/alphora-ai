import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Layers, Box } from 'lucide-react';
import * as THREE from 'three';
import { Section } from '../common/Section';
import { Button } from '../common/Button';
import { DemoTag } from '../common/DemoTag';
import { ProductMockup } from '../products/ProductMockup';
import { PRODUCTS } from '../../data/products';
import { EASE_SMOOTH } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function MorphingProduct3D({ productIndex }: { productIndex: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(productIndex);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    indexRef.current = productIndex;
  }, [productIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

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

    // Sculpture 0: AI Agent Console (Torus Knot + Orbital Nodes)
    const group0 = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.28, 96, 16);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x5bb4f5,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    group0.add(new THREE.Mesh(knotGeo, knotMat));

    const knotCoreGeo = new THREE.OctahedronGeometry(0.45, 0);
    const knotCoreMat = new THREE.MeshBasicMaterial({
      color: 0xf36b21,
      wireframe: true,
      transparent: true,
      opacity: 0.9,
    });
    group0.add(new THREE.Mesh(knotCoreGeo, knotCoreMat));
    rootGroup.add(group0);

    // Sculpture 1: Workflow Automation Studio (Synchronized Cube Matrix)
    const group1 = new THREE.Group();
    const outerCubeGeo = new THREE.BoxGeometry(1.55, 1.55, 1.55);
    const outerCubeEdges = new THREE.EdgesGeometry(outerCubeGeo);
    const outerCubeMat = new THREE.LineBasicMaterial({
      color: 0x5bb4f5,
      transparent: true,
      opacity: 0.85,
    });
    group1.add(new THREE.LineSegments(outerCubeEdges, outerCubeMat));

    const midCubeGeo = new THREE.BoxGeometry(1.0, 1.0, 1.0);
    const midCubeEdges = new THREE.EdgesGeometry(midCubeGeo);
    const midCubeMat = new THREE.LineBasicMaterial({
      color: 0xf36b21,
      transparent: true,
      opacity: 0.9,
    });
    const midCube = new THREE.LineSegments(midCubeEdges, midCubeMat);
    midCube.rotation.set(Math.PI / 4, Math.PI / 4, 0);
    group1.add(midCube);

    const innerCubeGeo = new THREE.BoxGeometry(0.48, 0.48, 0.48);
    const innerCubeMat = new THREE.MeshBasicMaterial({
      color: 0x1769aa,
      wireframe: true,
    });
    group1.add(new THREE.Mesh(innerCubeGeo, innerCubeMat));
    rootGroup.add(group1);

    // Sculpture 2: Insights Dashboard (Multi-Ring Gyroscope Sphere)
    const group2 = new THREE.Group();
    const sphereGeo = new THREE.IcosahedronGeometry(0.85, 1);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x5bb4f5,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    group2.add(new THREE.Mesh(sphereGeo, sphereMat));

    const ringAGeo = new THREE.TorusGeometry(1.35, 0.02, 12, 80);
    const ringAMat = new THREE.MeshBasicMaterial({ color: 0xf36b21 });
    const ringA = new THREE.Mesh(ringAGeo, ringAMat);
    ringA.rotation.x = Math.PI / 3;
    group2.add(ringA);

    const ringBGeo = new THREE.TorusGeometry(1.6, 0.015, 12, 80);
    const ringBMat = new THREE.MeshBasicMaterial({
      color: 0x7cc4fa,
      transparent: true,
      opacity: 0.75,
    });
    const ringB = new THREE.Mesh(ringBGeo, ringBMat);
    ringB.rotation.y = Math.PI / 3;
    group2.add(ringB);
    rootGroup.add(group2);

    const sculptures = [group0, group1, group2];
    sculptures.forEach((g, idx) => {
      const s = idx === indexRef.current % sculptures.length ? 1 : 0.001;
      g.scale.set(s, s, s);
      g.visible = s > 0.01;
    });

    // Pointer tilt interaction
    const targetRot = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRot.y = nx * 0.65;
      targetRot.x = ny * 0.5;
    };
    const onPointerLeave = () => {
      targetRot.x = 0;
      targetRot.y = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 220;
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
      const activeIdx = indexRef.current % sculptures.length;

      sculptures.forEach((g, idx) => {
        const targetScale = idx === activeIdx ? 1 : 0.001;
        const currentScale = g.scale.x;
        const nextScale = currentScale + (targetScale - currentScale) * 0.12;
        g.scale.set(nextScale, nextScale, nextScale);
        g.visible = nextScale > 0.015;
      });

      if (!reducedMotion) {
        group0.rotation.y = t * 0.45;
        group0.rotation.x = t * 0.25;

        group1.rotation.y = -t * 0.35;
        group1.rotation.x = t * 0.2;
        midCube.rotation.z = t * 0.6;

        group2.rotation.y = t * 0.35;
        ringA.rotation.z = t * 0.65;
        ringB.rotation.x = -t * 0.5;

        rootGroup.rotation.y += (targetRot.y - rootGroup.rotation.y) * 0.08;
        rootGroup.rotation.x += (targetRot.x - rootGroup.rotation.x) * 0.08;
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
      knotGeo.dispose();
      knotMat.dispose();
      knotCoreGeo.dispose();
      knotCoreMat.dispose();
      outerCubeGeo.dispose();
      outerCubeEdges.dispose();
      outerCubeMat.dispose();
      midCubeGeo.dispose();
      midCubeEdges.dispose();
      midCubeMat.dispose();
      innerCubeGeo.dispose();
      innerCubeMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      ringAGeo.dispose();
      ringAMat.dispose();
      ringBGeo.dispose();
      ringBMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div className="relative rounded-2xl bg-gradient-to-b from-[#0A1324]/90 to-[#04060B]/95 border border-white/10 overflow-hidden mb-4">
      <div className="absolute top-3 left-3.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 border border-white/10 backdrop-blur-md">
        <Box className="w-3 h-3 text-[#F36B21]" aria-hidden="true" />
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#7CC4FA]">
          3D Architecture Core · Drag / Hover
        </span>
      </div>
      <div
        ref={containerRef}
        aria-label="Interactive 3D product architecture sculpture"
        className="w-full h-[210px] sm:h-[230px] cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}

export function ProductsSection() {
  const [selectedId, setSelectedId] = useState(PRODUCTS[0].id);
  const selectedIndex = Math.max(
    0,
    PRODUCTS.findIndex((p) => p.id === selectedId)
  );
  const activeProduct = PRODUCTS[selectedIndex] || PRODUCTS[0];

  return (
    <Section
      id="products"
      chapterNumber="05"
      eyebrow="Products — Coming Soon"
      title="Innovative Products. Intelligent Experiences."
      subtitle="Our modular AI software platforms are currently in development. Explore the previews and enquire for early access."
      className="relative bg-[#04060B] overflow-hidden"
    >
      {/* Ambient volumetric light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/3 left-[12%] w-[460px] h-[460px] rounded-full bg-[#1769AA]/14 blur-[130px]" />
        <div className="absolute bottom-10 right-[10%] w-[400px] h-[400px] rounded-full bg-[#F36B21]/12 blur-[130px]" />
      </div>

      {/* Spatial Platform Selector Bar */}
      <div
        className="relative z-10 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#080D18]/90 backdrop-blur-xl border border-white/12 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] mb-8"
        role="tablist"
        aria-label="Select demo product"
      >
        {PRODUCTS.map((product, idx) => {
          const isSelected = product.id === selectedId;
          return (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(product.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-gradient-to-r from-[#1769AA] to-[#2684D1] text-white shadow-[0_6px_20px_-4px_rgba(23,105,170,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]'
                  : 'text-[#9CA3AF] hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <span className="font-mono text-[10px] opacity-75">0{idx + 1}</span>
              <span>{product.name}</span>
            </button>
          );
        })}
      </div>

      {/* Holographic Product Showcase Stage */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/12 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.88),0_0_32px_-8px_rgba(23,105,170,0.25),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden">
        {/* Top holographic shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/70 to-transparent"
        />

        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <DemoTag label="Coming Soon" />
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1769AA]/15 border border-[#5BB4F5]/30 font-mono text-[11px] text-[#7CC4FA]">
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  <span>{activeProduct.category}</span>
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {activeProduct.name}
              </h3>

              <p className="text-sm sm:text-base text-[#EAF4FB]/78 leading-relaxed">
                {activeProduct.description}
              </p>

              <ul className="space-y-3 pt-1">
                {activeProduct.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-[#EAF4FB]/90">
                    <span className="mt-0.5 w-5 h-5 rounded-lg bg-[#1769AA]/20 border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button to="/contact?interest=Upcoming+Products" withArrow magnetic>
                  Enquire Now
                </Button>
                <Button to={`/products/${activeProduct.slug}`} variant="secondary">
                  Preview Concept
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-7" data-cursor="View">
          {/* Interactive Morphing 3D Model */}
          <MorphingProduct3D productIndex={selectedIndex} />

          {/* Product UI Mockup */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              className="rounded-2xl p-2 bg-[#04060B]/70 border border-white/[0.08] shadow-inner"
            >
              <ProductMockup type={activeProduct.mockupType} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}