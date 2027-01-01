import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicePathways } from './components/ServicePathways';
import { StudioTour } from './components/StudioTour';
import { SessionProcess } from './components/SessionProcess';
import { TeamRoles } from './components/TeamRoles';
import { EnquirySection } from './components/EnquirySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { SERVICE_PATHWAYS, SITE_CONFIG } from './config/siteConfig';
import type { ServicePathway } from './types/site';

export default function App() {
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(SERVICE_PATHWAYS[0].id);

  const scrollToEnquiry = () => {
    const target = document.getElementById('enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPathway = (pathway: ServicePathway) => {
    setSelectedPathwayId(pathway.id);
    scrollToEnquiry();
  };

  return (
    <div className="min-h-screen flex flex-col bg-oat-50 text-ink-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-warmblue-900 focus:text-oat-50 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onRequestConsultation={scrollToEnquiry} />

      <main id="main-content" className="flex-1">
        <Hero onRequestConsultation={scrollToEnquiry} />
        <ServicePathways onSelectPathway={handleSelectPathway} />
        <StudioTour />
        <SessionProcess />
        <TeamRoles />
        <EnquirySection
          selectedPathwayId={selectedPathwayId}
          onPathwayChange={setSelectedPathwayId}
        />
        <FaqSection />
      </main>

      <Footer />

      {/* Compact Sticky Mobile CTA Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-oat-50/95 backdrop-blur-md border-t border-oat-200 px-4 py-2.5 shadow-[0_-4px_20px_-6px_rgba(23,42,55,0.12)]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-warmblue-900 truncate">
              {SITE_CONFIG.brand.name}
            </p>
            <p className="text-[11px] text-ink-muted truncate">Local enquiry preview</p>
          </div>
          <button
            type="button"
            onClick={scrollToEnquiry}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-warmblue-700 hover:bg-warmblue-800 text-oat-50 text-xs font-semibold transition-colors"
          >
            <span>{SITE_CONFIG.hero.primaryCta}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
