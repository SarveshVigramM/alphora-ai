import { Check, Layers } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { DemoTag } from '../components/common/DemoTag';
import { ProductMockup } from '../components/products/ProductMockup';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Products() {
  useDocumentMeta(
    'Upcoming Products | ALPHORAA AI INNOVATIONS',
    'Upcoming AI software platforms from ALPHORAA AI INNOVATIONS — AI Agent Console, Workflow Automation Studio, and Insights Dashboard.'
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
        title="Innovative Products. Intelligent Experiences."
        subtitle="Our modular AI platforms are coming soon. Explore the previews below and enquire for early access."
        demoLabel="Coming Soon"
      />

      <section className="relative py-16 sm:py-24 bg-[#030508] overflow-hidden">
        {/* Ambient volumetric glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-28 left-[10%] w-[460px] h-[460px] rounded-full bg-[#1769AA]/14 blur-[135px]" />
          <div className="absolute bottom-28 right-[10%] w-[420px] h-[420px] rounded-full bg-[#F36B21]/10 blur-[135px]" />
        </div>

        <Container className="relative z-10 space-y-12">
          {PRODUCTS.map((product, idx) => (
            <div
              key={product.id}
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0D1524]/95 via-[#070B13]/96 to-[#04060B]/98 backdrop-blur-2xl border border-white/10 hover:border-[#5BB4F5]/45 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 overflow-hidden"
            >
              {/* Top holographic shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/60 to-transparent opacity-45 group-hover:opacity-100 transition-opacity"
              />

              <div className={`lg:col-span-5 space-y-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <DemoTag label="Coming Soon" />
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1769AA]/15 border border-[#5BB4F5]/30 font-mono text-[11px] text-[#7CC4FA]">
                      <Layers className="w-3 h-3" aria-hidden="true" />
                      <span>{product.category}</span>
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#F36B21]">
                    SYS-0{idx + 1}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {product.name}
                </h2>
                <p className="text-base text-[#EAF4FB]/78 leading-relaxed">
                  {product.description}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-[#EAF4FB]/90">
                      <span className="mt-0.5 w-5 h-5 rounded-lg bg-[#1769AA]/20 border border-[#5BB4F5]/30 text-[#7CC4FA] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button to="/contact?interest=Upcoming+Products" withArrow>
                    Enquire Now
                  </Button>
                  <Button to={`/products/${product.slug}`} variant="secondary">
                    Preview Concept
                  </Button>
                </div>
              </div>

              <div
                className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
                data-cursor="View"
              >
                <div className="rounded-2xl p-2 bg-[#04060B]/70 border border-white/[0.08] shadow-inner">
                  <ProductMockup type={product.mockupType} />
                </div>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}