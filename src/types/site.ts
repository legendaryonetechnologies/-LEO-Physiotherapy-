export interface NavItem {
  label: string;
  href: string;
}

export interface ServicePathway {
  id: string;
  category: 'consultation' | 'rehabilitation' | 'sports' | 'workplace';
  categoryLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  formatLabel: string;
  durationExample: string;
  audienceNote: string;
  defaultSlotGroup: string;
}

export interface StudioSpace {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  timingLabel: string;
  description: string;
  note: string;
}

export interface TeamRole {
  id: string;
  roleTitle: string;
  focusArea: string;
  responsibilities: string[];
  accent: 'warmblue' | 'terra' | 'oat';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SlotPreference {
  id: string;
  dayWindow: string;
  timeWindow: string;
  availabilityNote: string;
}
