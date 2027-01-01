import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-warmblue-900 text-oat-50 border-t border-warmblue-800 pb-20 sm:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-warmblue-700/60">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-xl bg-[#07090C] border border-warmblue-600/40 p-1 flex items-center justify-center">
                <img
                  src={SITE_CONFIG.developer.logoPath}
                  alt={SITE_CONFIG.developer.logoAlt}
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-oat-50 leading-tight">
                  {SITE_CONFIG.brand.name}
                </p>
                <p className="text-xs text-warmblue-200">{SITE_CONFIG.brand.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-warmblue-100/85 leading-relaxed max-w-sm">
              {SITE_CONFIG.brand.demoNotice} All service categories, studio spaces, team role
              labels, and slot windows shown on this page are illustrative placeholders.
            </p>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-200 mb-4">
              Sections
            </h3>
            <ul className="space-y-2.5 text-sm text-warmblue-100">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#enquiry" className="hover:text-white transition-colors">
                  Enquiry Preview
                </a>
              </li>
            </ul>
          </div>

          {/* Local-Only Privacy Notice */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-200 mb-4">
              Demo Privacy Notice
            </h3>
            <p className="text-sm text-warmblue-100/85 leading-relaxed">
              This static landing page uses no backend, database, cookies, analytics trackers, or
              external API calls. Any details typed into the enquiry form remain strictly inside
              your browser memory and clear when you refresh or press Reset.
            </p>
          </div>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warmblue-200">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {SITE_CONFIG.brand.name} (Fictional Demo) ·{' '}
            {SITE_CONFIG.brand.tamilPhrase}
          </p>

          <a
            href={SITE_CONFIG.developer.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-warmblue-800/80 border border-warmblue-700/60 hover:border-terra-400/60 text-oat-50 transition-colors"
          >
            <img
              src={SITE_CONFIG.developer.logoPath}
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
              className="w-5 h-5 object-contain rounded-sm bg-[#07090C]"
            />
            <span>{SITE_CONFIG.developer.credit}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-terra-200 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
