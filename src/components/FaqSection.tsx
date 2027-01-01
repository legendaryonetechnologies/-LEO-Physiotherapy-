import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="py-16 sm:py-20 lg:py-24 bg-oat-100 border-t border-oat-200/70"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-600 mb-3">
            07 · Practical FAQs
          </p>
          <h2
            id="faqs-heading"
            className="font-display text-3xl sm:text-4xl font-medium text-warmblue-900 tracking-tight"
          >
            Good to know before you enquire.
          </h2>
          <p className="mt-3 text-base text-ink-body max-w-xl mx-auto leading-relaxed">
            Straightforward answers about this demo website, what information an enquiry preview
            contains, and how a future owner customises it.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-oat-50 border border-oat-200 overflow-hidden shadow-sm"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-oat-100/60 transition-colors"
                  >
                    <span className="font-display text-lg font-medium text-warmblue-900 leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-terra-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    className="px-6 pb-5 pt-0 text-sm sm:text-base text-ink-body leading-relaxed border-t border-oat-200/60"
                  >
                    <p className="pt-4">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
