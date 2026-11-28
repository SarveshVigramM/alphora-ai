import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github, Youtube, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { Logo } from '../common/Logo';
import { Container } from '../common/Container';
import { SITE_CONFIG } from '../../data/config';
import { FOOTER_QUICK_LINKS, LEGAL_LINKS } from '../../data/navigation';
import { SERVICES } from '../../data/services';

const SOCIAL_ICONS: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin,
  X: Twitter,
  GitHub: Github,
  YouTube: Youtube,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative keep-dark bg-[#030508] text-white border-t border-white/10 overflow-hidden">
      {/* Top holographic hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#5BB4F5]/50 to-transparent"
      />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[680px] h-[260px] rounded-full bg-[#1769AA]/12 blur-[130px]"
      />

      <Container className="relative z-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="text-sm text-[#EAF4FB]/75 leading-relaxed max-w-sm">
              Engineering intelligent AI systems, autonomous agents, and resilient software automation for modern organizations.
            </p>
            {SITE_CONFIG.socialLinks.length > 0 && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5BB4F5]/80 mb-3">
                  Connect With Us
                </p>
                <div className="flex items-center gap-2.5">
                  {SITE_CONFIG.socialLinks.map((social) => {
                    const Icon = SOCIAL_ICONS[social.label] || Github;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/12 flex items-center justify-center text-[#EAF4FB] hover:bg-gradient-to-br hover:from-[#1769AA] hover:to-[#F36B21] hover:border-transparent hover:text-white hover:shadow-[0_0_18px_rgba(243,107,33,0.4)] transition-all duration-200"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5BB4F5] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#EAF4FB]/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5BB4F5] mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-[#EAF4FB]/75 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5BB4F5]">
              Direct Channels
            </h3>
            <ul className="space-y-3 text-sm text-[#EAF4FB]/80">
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#1769AA]/15 border border-[#5BB4F5]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-[#F36B21]" aria-hidden="true" />
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.contactPlaceholders.email}`}
                  className="hover:text-white transition-colors break-all pt-1"
                >
                  {SITE_CONFIG.contactPlaceholders.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#1769AA]/15 border border-[#5BB4F5]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#F36B21]" aria-hidden="true" />
                </span>
                <span className="pt-1">{SITE_CONFIG.contactPlaceholders.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#1769AA]/15 border border-[#5BB4F5]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F36B21]" aria-hidden="true" />
                </span>
                <span className="pt-1">{SITE_CONFIG.contactPlaceholders.address}</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                to="/submit-testimonial"
                className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs font-semibold text-white hover:bg-gradient-to-r hover:from-[#1769AA] hover:to-[#F36B21] hover:border-transparent transition-all duration-200"
              >
                <span>Share Your Experience</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAF4FB]/60">
          <p>&copy; {currentYear} {SITE_CONFIG.companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}