import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, Sparkles, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';
import { Button } from '../common/Button';
import { IconRenderer } from '../common/IconRenderer';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { SERVICES } from '../../data/services';
import { INDUSTRIES } from '../../data/industries';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useSmoothScroll } from '../../context/SmoothScrollContext';
import { EASE_SETTLE } from '../../animations/variants';

export function Header() {
  const scrollY = useScrollPosition();
  const location = useLocation();
  const { setLocked } = useSmoothScroll();
  const isHome = location.pathname === '/';
  const isScrolled = scrollY > 32 || !isHome;
  const isTransparentDarkHero = isHome && !isScrolled;

  const [openMenu, setOpenMenu] = useState<'services' | 'solutions' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'services' | 'solutions' | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setLocked(mobileOpen);
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
        setLocked(false);
      };
    }
  }, [mobileOpen, setLocked]);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        isScrolled ? 'pt-2.5 sm:pt-3.5 px-3 sm:px-6' : 'pt-4 sm:pt-5 px-4 sm:px-6'
      }`}
    >
      {/* Floating Spatial Glass Capsule */}
      <div
        className={`mx-auto w-full max-w-[1280px] transition-all duration-500 ${
          isScrolled
            ? 'rounded-2xl bg-[#070B14]/82 backdrop-blur-xl border border-white/12 shadow-[0_18px_48px_-12px_rgba(0,0,0,0.85),0_0_24px_-6px_rgba(23,105,170,0.28),inset_0_1px_0_rgba(255,255,255,0.12)] px-4 sm:px-6 py-2.5'
            : 'rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] px-4 sm:px-6 py-3'
        } flex items-center justify-between gap-4 lg:gap-8 ${
          isTransparentDarkHero ? 'keep-dark' : ''
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <Logo variant={isTransparentDarkHero ? 'light' : 'dark'} />

        {/* Zone 2: Desktop Spatial Pill Navigation */}
        <nav
          className="hidden xl:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]"
          aria-label="Main navigation"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            if (item.hasMegaMenu) {
              const menuKey = item.hasMegaMenu;
              const isActive =
                location.pathname.startsWith(item.path) || openMenu === menuKey;
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(menuKey)}
                  onMouseLeave={() => setOpenMenu((prev) => (prev === menuKey ? null : prev))}
                >
                  <button
                    type="button"
                    aria-expanded={openMenu === menuKey}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenMenu((prev) => (prev === menuKey ? null : menuKey))
                    }
                    className={`relative px-3.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-white bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                        : 'text-[#EAF4FB]/80 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openMenu === menuKey ? 'rotate-180 text-[#F36B21]' : 'text-[#5BB4F5]'
                      }`}
                      aria-hidden="true"
                    />
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#5BB4F5] to-[#F36B21]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              );
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `group relative px-3.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'text-[#EAF4FB]/80 hover:text-white hover:bg-white/[0.04]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#5BB4F5] to-[#F36B21] transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Magnetic Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button to="/contact" size="sm" withArrow magnetic>
              Let&apos;s Talk
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/[0.06] text-white hover:bg-white/15 hover:border-[#5BB4F5]/50 transition-all cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop Spatial Command Mega Menu */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: EASE_SETTLE }}
            onMouseEnter={() => setOpenMenu(openMenu)}
            onMouseLeave={() => setOpenMenu(null)}
            className="hidden xl:block mx-auto max-w-[1280px] mt-2.5 rounded-2xl bg-[#070B14]/95 backdrop-blur-2xl border border-white/12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9),0_0_32px_-8px_rgba(23,105,170,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden"
          >
            {/* Top holographic accent hairline */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#5BB4F5]/60 to-transparent" />

            <div className="px-7 py-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F36B21]" aria-hidden="true" />
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#5BB4F5]">
                    {openMenu === 'services'
                      ? 'Capabilities & Autonomous Engineering'
                      : 'Enterprise Industry Architecture'}
                  </p>
                </div>
                <Link
                  to={openMenu === 'services' ? '/services' : '/solutions'}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#EAF4FB] hover:text-[#F36B21] transition-colors"
                >
                  <span>Explore all {openMenu === 'services' ? 'Services' : 'Solutions'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {openMenu === 'services' ? (
                <div className="grid grid-cols-4 gap-2.5">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      className="group relative flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-[#1769AA]/15 hover:border-[#5BB4F5]/40 transition-all duration-200"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0D1626] border border-[#5BB4F5]/20 text-[#5BB4F5] flex items-center justify-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#1769AA] group-hover:to-[#F36B21] group-hover:text-white group-hover:border-transparent transition-all duration-200">
                        <IconRenderer name={service.icon} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white group-hover:text-[#7CC4FA] transition-colors flex items-center gap-1">
                          <span className="truncate">{service.title}</span>
                        </p>
                        <p className="text-xs text-[#9CA3AF] line-clamp-2 mt-0.5 leading-snug">
                          {service.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5">
                  {INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.id}
                      to={`/solutions/${ind.slug}`}
                      className="group relative flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-[#1769AA]/15 hover:border-[#5BB4F5]/40 transition-all duration-200"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0D1626] border border-[#5BB4F5]/20 text-[#5BB4F5] flex items-center justify-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#1769AA] group-hover:to-[#F36B21] group-hover:text-white group-hover:border-transparent transition-all duration-200">
                        <IconRenderer name={ind.icon} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white group-hover:text-[#7CC4FA] transition-colors truncate">
                          {ind.name}
                        </p>
                        <p className="text-xs text-[#9CA3AF] line-clamp-2 mt-0.5 leading-snug">
                          {ind.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Slide-In Spatial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 xl:hidden bg-[#030508]/80 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: EASE_SETTLE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto w-full max-w-sm h-[100dvh] bg-[#070B14]/98 border-l border-white/10 shadow-2xl flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
                <Logo variant="dark" />
                <div className="flex items-center gap-1.5">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <nav
                className="flex-1 overflow-y-auto px-5 py-5 space-y-1.5"
                aria-label="Mobile navigation links"
              >
                {MAIN_NAV_ITEMS.map((item, idx) => {
                  if (item.hasMegaMenu) {
                    const key = item.hasMegaMenu;
                    const expanded = mobileAccordion === key;
                    const subItems =
                      key === 'services'
                        ? SERVICES.map((s) => ({ label: s.title, to: `/services/${s.slug}` }))
                        : INDUSTRIES.map((i) => ({ label: i.name, to: `/solutions/${i.slug}` }));
                    return (
                      <motion.div
                        key={item.path}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        className="rounded-xl bg-white/[0.02] border border-white/[0.05] px-3.5 py-1"
                      >
                        <div className="flex items-center justify-between">
                          <Link
                            to={item.path}
                            className="py-2.5 text-base font-medium text-white"
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileAccordion(expanded ? null : key)}
                            aria-expanded={expanded}
                            aria-label={`Toggle ${item.label} submenu`}
                            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-white/10 cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                expanded ? 'rotate-180 text-[#F36B21]' : ''
                              }`}
                            />
                          </button>
                        </div>
                        {expanded && (
                          <div className="pl-2.5 pb-3 pt-1 space-y-1 border-t border-white/[0.06]">
                            {subItems.map((sub) => (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                className="block py-2 text-sm text-[#9CA3AF] hover:text-[#5BB4F5] transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                          `block px-3.5 py-3 rounded-xl text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[#1769AA]/20 text-[#7CC4FA] border border-[#5BB4F5]/30'
                              : 'text-white hover:bg-white/[0.04]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="p-5 border-t border-white/[0.08] bg-[#04060B]">
                <Button to="/contact" size="md" withArrow className="w-full">
                  Let&apos;s Talk
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}