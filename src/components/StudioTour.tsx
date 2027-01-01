import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { STUDIO_SPACES } from '../config/siteConfig';

export function StudioTour() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % STUDIO_SPACES.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + STUDIO_SPACES.length) % STUDIO_SPACES.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activeSpace = lightboxIndex !== null ? STUDIO_SPACES[lightboxIndex] : null;

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="py-16 sm:py-20 lg:py-24 bg-oat-50 border-t border-oat-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-600 mb-3">
            03 · Studio &amp; Equipment Tour
          </p>
          <h2
            id="studio-heading"
            className="font-display text-3xl sm:text-4xl font-medium text-warmblue-900 tracking-tight"
          >
            Warm timber, quiet light, and uncluttered space.
          </h2>
          <p className="mt-3 text-base text-ink-body leading-relaxed">
            Designed to feel grounded rather than clinical. Explore three illustrative areas of the
            studio concept — click any space to inspect it in detail.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STUDIO_SPACES.map((space, index) => (
            <article
              key={space.id}
              className="group flex flex-col rounded-3xl bg-white border border-oat-200 overflow-hidden shadow-card hover:shadow-elevated transition-all"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Inspect ${space.title} in larger view`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-oat-100 text-left focus-visible:outline-offset-0"
              >
                <img
                  src={space.image}
                  alt={space.imageAlt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-oat-50/90 text-warmblue-900 flex items-center justify-center shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold text-warmblue-600 mb-1.5">{space.subtitle}</p>
                <h3 className="font-display text-xl font-medium text-warmblue-900 mb-2.5">
                  {space.title}
                </h3>
                <p className="text-sm text-ink-body leading-relaxed mb-5 flex-1">
                  {space.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-oat-100">
                  {space.features.map((feat) => (
                    <span
                      key={feat}
                      className="px-2.5 py-1 rounded-full bg-oat-100 text-ink-body text-xs font-medium"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Dialog */}
      {activeSpace && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-warmblue-900/80 backdrop-blur-sm p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl bg-oat-50 border border-oat-200 overflow-hidden shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-oat-200">
              <div>
                <h3 id="lightbox-title" className="font-display text-xl text-warmblue-900">
                  {activeSpace.title}
                </h3>
                <p className="text-xs text-ink-muted">{activeSpace.subtitle} · Illustrative artwork</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close studio view"
                className="w-9 h-9 rounded-full bg-oat-100 hover:bg-oat-200 text-warmblue-900 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-oat-100">
              <img
                src={activeSpace.image}
                alt={activeSpace.imageAlt}
                className="w-full max-h-[60vh] object-contain mx-auto"
              />
            </div>

            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-oat-200">
              <p className="text-sm text-ink-body max-w-xl">{activeSpace.description}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + STUDIO_SPACES.length) % STUDIO_SPACES.length)
                  }
                  aria-label="Previous studio view"
                  className="w-9 h-9 rounded-full border border-oat-300 hover:bg-oat-100 flex items-center justify-center text-warmblue-900"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-medium text-ink-muted px-1">
                  {lightboxIndex + 1} / {STUDIO_SPACES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % STUDIO_SPACES.length)}
                  aria-label="Next studio view"
                  className="w-9 h-9 rounded-full border border-oat-300 hover:bg-oat-100 flex items-center justify-center text-warmblue-900"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
