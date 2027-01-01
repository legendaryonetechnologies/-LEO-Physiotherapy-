import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICE_PATHWAYS } from '../config/siteConfig';
import type { ServicePathway } from '../types/site';

interface ServicePathwaysProps {
  onSelectPathway: (pathway: ServicePathway) => void;
}

export function ServicePathways({ onSelectPathway }: ServicePathwaysProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredPathways =
    activeCategory === 'all'
      ? SERVICE_PATHWAYS
      : SERVICE_PATHWAYS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="pathways"
      aria-labelledby="pathways-heading"
      className="py-16 sm:py-20 lg:py-24 bg-oat-100 border-t border-oat-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-600 mb-3">
              02 · Service Pathways
            </p>
            <h2
              id="pathways-heading"
              className="font-display text-3xl sm:text-4xl font-medium text-warmblue-900 tracking-tight"
            >
              Clear consultation categories, paced around you.
            </h2>
            <p className="mt-3 text-base text-ink-body leading-relaxed">
              Browse the four illustrative enquiry categories offered in this studio demo. Select
              any pathway to pre-fill the local consultation enquiry form below.
            </p>
          </div>

          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="self-start md:self-auto inline-flex items-center gap-1.5 text-sm font-medium text-warmblue-700 hover:text-warmblue-900 underline underline-offset-4"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Show all pathways
            </button>
          )}
        </div>

        {/* Accessible Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter service pathways"
          className="flex flex-wrap gap-2.5 mb-10"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  isSelected
                    ? 'bg-warmblue-700 text-oat-50 border-warmblue-700 shadow-sm'
                    : 'bg-oat-50 text-ink-body border-oat-300 hover:border-warmblue-500 hover:text-warmblue-800'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Pathways Grid */}
        {filteredPathways.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredPathways.map((pathway) => (
              <article
                key={pathway.id}
                className="flex flex-col justify-between rounded-3xl bg-oat-50 border border-oat-200 p-6 sm:p-8 shadow-card hover:shadow-elevated transition-shadow"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-warmblue-100 text-warmblue-800 text-xs font-semibold">
                      {pathway.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                      <Clock className="w-3.5 h-3.5 text-terra-500" aria-hidden="true" />
                      {pathway.durationExample}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-warmblue-900 mb-3">
                    {pathway.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-body leading-relaxed mb-5">
                    {pathway.summary}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {pathway.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-ink-body leading-snug"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-terra-500 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-oat-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-ink-muted leading-snug max-w-xs">
                    <span className="font-semibold text-warmblue-800 block mb-0.5">
                      {pathway.formatLabel}
                    </span>
                    {pathway.audienceNote}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPathway(pathway)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-terra-500 hover:bg-terra-600 text-oat-50 text-sm font-semibold transition-colors shrink-0"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-oat-50 border border-dashed border-oat-300 p-10 text-center">
            <p className="text-base text-warmblue-900 font-medium">
              No pathways match the selected category.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="mt-4 px-5 py-2 rounded-full bg-warmblue-700 text-oat-50 text-sm font-semibold"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
