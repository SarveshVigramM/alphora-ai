import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Container } from './Container';
import { DemoTag } from './DemoTag';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  subtitle?: string;
  demoLabel?: string;
}

export function PageHeader({ breadcrumbs, title, subtitle, demoLabel }: PageHeaderProps) {
  useEffect(() => {
    const scriptId = 'alphoraa-breadcrumb-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    const itemListElement = breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.label,
      ...(crumb.to
        ? { item: `https://www.alphoraa.ai${crumb.to === '/' ? '/' : crumb.to}` }
        : {}),
    }));
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement,
    });
    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [breadcrumbs]);

  return (
    <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 bg-gradient-to-b from-[#090F1D] via-[#050811] to-[#030508] border-b border-white/10 overflow-hidden">
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-45"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 100%)',
        }}
      />

      {/* Ambient volumetric light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-[15%] w-[460px] h-[300px] rounded-full bg-[#1769AA]/18 blur-[120px]" />
        <div className="absolute -top-16 right-[12%] w-[360px] h-[260px] rounded-full bg-[#F36B21]/12 blur-[110px]" />
      </div>

      {/* Bottom holographic hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/40 to-transparent"
      />

      <Container className="relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="inline-flex flex-wrap items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs sm:text-sm text-[#9CA3AF]">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#5BB4F5]/60" aria-hidden="true" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-[#7CC4FA] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[#EAF4FB]" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl space-y-4">
          {demoLabel && <DemoTag label={demoLabel} />}
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.14]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-[#EAF4FB]/78 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}