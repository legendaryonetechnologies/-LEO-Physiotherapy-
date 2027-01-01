import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface NavbarProps {
  onRequestConsultation: () => void;
}

export function Navbar({ onRequestConsultation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-oat-50/95 backdrop-blur-md border-b border-oat-200/80 shadow-soft'
          : 'bg-oat-50 border-b border-oat-200/50'
      }`}
    >
      {/* Subtle Demo Bar */}
      <div className="bg-warmblue-900 text-oat-50 text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="tracking-wide opacity-90">{SITE_CONFIG.brand.demoNotice}</span>
          <a
            href={SITE_CONFIG.developer.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-warmblue-100 hover:text-white underline underline-offset-2 transition-colors"
          >
            <span>{SITE_CONFIG.developer.name}</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4"
      >
        {/* Brand Identity + Legendary One Logo at Top */}
        <a
          href="#hero"
          className="flex items-center gap-3 min-w-0 group focus-visible:outline-offset-4"
          aria-label="LEO Physiotherapy — Back to top"
        >
          <span className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#07090C] border border-warmblue-700/30 p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <img
              src={SITE_CONFIG.developer.logoPath}
              alt={SITE_CONFIG.developer.logoAlt}
              width={36}
              height={36}
              className="w-full h-full object-contain"
            />
          </span>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="font-display text-lg sm:text-xl font-semibold text-warmblue-900 tracking-tight truncate">
              {SITE_CONFIG.brand.name}
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-ink-muted tracking-wide truncate">
              {SITE_CONFIG.brand.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Anchor Links */}
        <div className="hidden lg:flex items-center gap-7">
          {SITE_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-body hover:text-warmblue-700 transition-colors relative py-1"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Primary Action */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={onRequestConsultation}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-warmblue-700 hover:bg-warmblue-800 text-oat-50 text-sm font-semibold transition-colors shadow-sm"
          >
            {SITE_CONFIG.hero.primaryCta}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-oat-300 text-warmblue-900 hover:bg-oat-100 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-oat-200 bg-oat-50 px-4 pt-3 pb-6 shadow-elevated"
        >
          <div className="flex flex-col gap-1">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-medium text-warmblue-900 hover:bg-oat-100 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-oat-200 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestConsultation();
              }}
              className="w-full py-3 rounded-full bg-warmblue-700 hover:bg-warmblue-800 text-oat-50 text-sm font-semibold transition-colors"
            >
              {SITE_CONFIG.hero.primaryCta}
            </button>
            <p className="text-xs text-center text-ink-muted">
              {SITE_CONFIG.brand.tamilPhrase} · {SITE_CONFIG.brand.tamilMeaning}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
