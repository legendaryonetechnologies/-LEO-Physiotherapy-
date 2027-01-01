import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface HeroProps {
  onRequestConsultation: () => void;
}

export function Hero({ onRequestConsultation }: HeroProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative bg-oat-50 overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle architectural background shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-warmblue-100/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-terra-100/50 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-warmblue-100/80 text-warmblue-800 text-xs font-semibold tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-terra-500" aria-hidden="true" />
              <span>{SITE_CONFIG.hero.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-warmblue-900 leading-[1.08] tracking-tight"
            >
              {SITE_CONFIG.hero.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-ink-body leading-relaxed max-w-xl">
              {SITE_CONFIG.hero.subheadline}
            </p>

            {/* Subtle Tamil wellbeing phrase */}
            <p className="mt-4 text-sm text-terra-600 font-medium tracking-wide">
              {SITE_CONFIG.brand.tamilPhrase}{' '}
              <span className="text-ink-muted font-normal">
                — {SITE_CONFIG.brand.tamilMeaning}
              </span>
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={onRequestConsultation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-warmblue-700 hover:bg-warmblue-800 text-oat-50 text-sm sm:text-base font-semibold transition-all shadow-card hover:shadow-elevated"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#pathways"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-oat-300 bg-white/70 hover:bg-oat-100 text-warmblue-900 text-sm sm:text-base font-semibold transition-colors"
              >
                <Compass className="w-4 h-4 text-terra-500" aria-hidden="true" />
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Grounded informational reassurance strip */}
            <div className="mt-9 pt-6 border-t border-oat-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-warmblue-600 shrink-0" aria-hidden="true" />
                Local demo enquiry preview only
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-oat-300">
                •
              </span>
              <span>No health records requested</span>
              <span aria-hidden="true" className="hidden sm:inline text-oat-300">
                •
              </span>
              <span>Non-clinical overview</span>
            </div>
          </div>

          {/* Editorial Studio Visual Column */}
          <div className="lg:col-span-6">
            <figure className="relative rounded-3xl overflow-hidden bg-oat-100 border border-oat-200 shadow-elevated">
              <img
                src={SITE_CONFIG.hero.image}
                alt={SITE_CONFIG.hero.imageAlt}
                width={1200}
                height={800}
                className="w-full h-auto aspect-[3/2] object-cover block"
              />
              <figcaption className="px-5 py-3.5 bg-white/90 backdrop-blur-sm border-t border-oat-200 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span className="font-medium text-warmblue-900">
                  {SITE_CONFIG.hero.caption}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-terra-50 text-terra-700 font-medium">
                  Editorial Artwork
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
