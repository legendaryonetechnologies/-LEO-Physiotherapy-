import type {
  FaqItem,
  NavItem,
  ProcessStep,
  ServicePathway,
  SlotPreference,
  StudioSpace,
  TeamRole,
} from '../types/site';

/**
 * Editable configuration for LEO Physiotherapy.
 * Replace placeholder values below with verified business details before production launch.
 */
export const SITE_CONFIG = {
  brand: {
    name: 'LEO Physiotherapy',
    shortName: 'LEO',
    tagline: 'Physiotherapy & Rehabilitation Centre',
    tamilPhrase: 'நலத்துடன் முன்னேறுவோம்',
    tamilMeaning: 'Moving forward in comfort and wellbeing',
    demoNotice: 'Fictional business website demo by Legendary One.',
  },
  developer: {
    name: 'Legendary One',
    credit: 'Designed by Legendary One — Where Innovation Meets Excellence.',
    website: 'https://www.legendaryone.in',
    logoPath: './images/legendary-one-logo.png',
    logoAlt: 'Legendary One official logo',
  },
  contactPlaceholders: {
    configured: false,
    locationLabel: '[Placeholder City / Neighbourhood — to be confirmed]',
    hoursLabel: '[Placeholder Hours: Mon–Sat, morning & afternoon windows]',
    phoneLabel: 'Hidden in demo (configure verified clinic phone before launch)',
    emailLabel: 'Hidden in demo (configure verified clinic email before launch)',
    whatsappLabel: 'Disabled in demo (enable only with verified business number)',
  },
  hero: {
    eyebrow: 'Supervised Rehabilitation Consultations · Demo',
    headline: 'Move forward, one supported step at a time.',
    subheadline:
      'A calm, adult-focused physiotherapy and rehabilitation studio offering initial consultations, structured appointment categories, sports recovery conversations, and workplace movement education enquiries.',
    primaryCta: 'Request a consultation',
    secondaryCta: 'Explore pathways',
    image: './images/hero-studio.svg',
    imageAlt:
      'Calm sunlit physiotherapy studio illustration with warm beige walls, wooden seating, terracotta planter, and two adults in a non-clinical conversation',
    caption: 'Illustrative studio concept — non-clinical consultation space',
  },
  navigation: [
    { label: 'Pathways', href: '#pathways' },
    { label: 'Studio', href: '#studio' },
    { label: 'Process', href: '#process' },
    { label: 'Team Roles', href: '#team' },
    { label: 'FAQs', href: '#faqs' },
  ] satisfies NavItem[],
};

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Pathways' },
  { id: 'consultation', label: 'Initial Consultation' },
  { id: 'rehabilitation', label: 'Rehabilitation' },
  { id: 'sports', label: 'Sports Recovery' },
  { id: 'workplace', label: 'Workplace Education' },
] as const;

export const SERVICE_PATHWAYS: ServicePathway[] = [
  {
    id: 'initial-consultation',
    category: 'consultation',
    categoryLabel: 'Initial Consultation',
    title: 'Initial Consultation Enquiry',
    summary:
      'A calm, unhurried introductory session designed to listen to your day-to-day movement goals and clarify which appointment category fits your preference.',
    highlights: [
      'Non-hurried introductory conversation in a private consultation corner',
      'Overview of studio facilities, appointment scheduling, and session etiquette',
      'Clear next-step scheduling options without medical jargon or pressure',
    ],
    formatLabel: 'In-studio · 1-to-1 conversation',
    durationExample: 'Illustrative window: 45 min slot',
    audienceNote: 'Recommended starting point for new adult visitors.',
    defaultSlotGroup: 'Weekday Morning',
  },
  {
    id: 'rehabilitation-categories',
    category: 'rehabilitation',
    categoryLabel: 'Rehabilitation',
    title: 'Rehabilitation Appointment Categories',
    summary:
      'Organised appointment categories for adults seeking supervised, paced mobility sessions inside a quiet, sunlit movement studio.',
    highlights: [
      'Mobility & posture awareness session category',
      'Guided everyday movement & strength-building category',
      'Ongoing follow-up check-in appointment category',
    ],
    formatLabel: 'In-studio · Supervised session',
    durationExample: 'Illustrative window: 45–60 min slot',
    audienceNote: 'Categories shown are illustrative demo labels; exact scope is confirmed by the clinic.',
    defaultSlotGroup: 'Weekday Afternoon',
  },
  {
    id: 'sports-recovery',
    category: 'sports',
    categoryLabel: 'Sports Recovery',
    title: 'Sports Recovery Consultation',
    summary:
      'A dedicated consultation enquiry for recreational runners, court players, and active adults wishing to discuss return-to-activity planning with a practitioner.',
    highlights: [
      'Conversation around your weekly sport or fitness routine',
      'Introduction to the studio movement bay and neutral mobility props',
      'Flexible early morning or evening slot preference requests',
    ],
    formatLabel: 'In-studio · Active adult consultation',
    durationExample: 'Illustrative window: 45 min slot',
    audienceNote: 'No online exercise prescriptions or recovery timelines are provided on this demo.',
    defaultSlotGroup: 'Weekday Evening',
  },
  {
    id: 'workplace-education',
    category: 'workplace',
    categoryLabel: 'Workplace Education',
    title: 'Workplace Movement Education Enquiries',
    summary:
      'Group-oriented enquiry pathway for offices and teams looking to arrange practical desk-posture awareness and movement break education sessions.',
    highlights: [
      'Enquiry options for small teams or department workshops',
      'Overview of on-site or studio-hosted educational format options',
      'Custom scheduling preferences tailored to working hours',
    ],
    formatLabel: 'Group enquiry · Studio or on-site',
    durationExample: 'Illustrative window: 60 min briefing',
    audienceNote: 'Informational awareness sessions only; does not replace individual consultations.',
    defaultSlotGroup: 'Weekend Morning',
  },
];

export const STUDIO_SPACES: StudioSpace[] = [
  {
    id: 'consultation-corner',
    title: 'Quiet Consultation Corner',
    subtitle: 'Calm, non-clinical first impressions',
    description:
      'Designed around warm limewash tones, comfortable armchairs, and natural daylight so every first conversation feels respectful and relaxed.',
    image: './images/studio-consultation.svg',
    imageAlt:
      'Editorial illustration of a quiet consultation corner with a curved warm-blue armchair, terracotta side table, and soft morning window light',
    features: ['Acoustic privacy', 'Warm natural lighting', 'Seated non-clinical setting'],
  },
  {
    id: 'mobility-equipment',
    title: 'Neutral Mobility Studio',
    subtitle: 'Purposeful, clutter-free apparatus',
    description:
      'Timber wall stall bars, rolled linen mats, cork blocks, and coiled resistance bands arranged thoughtfully without harsh clinical glare.',
    image: './images/studio-mobility.svg',
    imageAlt:
      'Editorial illustration of neutral mobility equipment including wooden stall bars, rolled linen mats, cork blocks, and a warm-blue stability ball',
    features: ['Wooden stall bars', 'Cork blocks & rollers', 'Matte stability tools'],
  },
  {
    id: 'movement-bay',
    title: 'Open Sunlit Movement Bay',
    subtitle: 'Room to practise unhurried motion',
    description:
      'An airy, open-floor timber bay built for calm supervised sessions, balance awareness work, and small-group workplace demonstrations.',
    image: './images/studio-movement.svg',
    imageAlt:
      'Editorial illustration of an open sunlit movement studio bay with a slate-blue timber bench, cork rollers, and a balance board',
    features: ['Pale oak flooring', 'Natural cross-ventilation', 'Clear floor space'],
  },
];

export const SESSION_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Submit an Enquiry Preview',
    timingLabel: 'Step 1 · Online demo',
    description:
      'Select your preferred service category and time window in the local enquiry form below. No sensitive health details or documents are requested.',
    note: 'In this demo, submissions stay strictly in your browser.',
  },
  {
    step: '02',
    title: 'Clinic Callback & Slot Confirmation',
    timingLabel: 'Step 2 · Future live workflow',
    description:
      'On a live clinic site, the reception coordinator reviews your preference and confirms an available appointment window directly with you.',
    note: 'An enquiry is distinct from a confirmed booking.',
  },
  {
    step: '03',
    title: 'Calm Studio Welcome',
    timingLabel: 'Step 3 · Arrival',
    description:
      'Arrive a few minutes early in comfortable, easy-to-move clothing. The consultation corner offers a quiet pause before your session begins.',
    note: 'No rushed waiting room atmosphere.',
  },
  {
    step: '04',
    title: 'Ongoing Scheduling Choice',
    timingLabel: 'Step 4 · Follow-up',
    description:
      'After the introductory conversation, you decide whether to arrange future supervised sessions or workplace briefings at a pace that suits your calendar.',
    note: 'Zero mandatory packages or automated renewals.',
  },
];

export const TEAM_ROLES: TeamRole[] = [
  {
    id: 'lead-role',
    roleTitle: 'Lead Consultation Coordinator',
    focusArea: 'Fictional Role Label',
    responsibilities: [
      'Guides initial non-clinical intake conversations',
      'Helps adults pick an appropriate appointment category',
      'Coordinates scheduling preferences across studio rooms',
    ],
    accent: 'warmblue',
  },
  {
    id: 'mobility-role',
    roleTitle: 'Studio Mobility Practitioner',
    focusArea: 'Fictional Role Label',
    responsibilities: [
      'Supports paced sessions inside the open movement bay',
      'Prepares neutral studio equipment prior to arrival',
      'Maintains a calm, respectful session environment',
    ],
    accent: 'terra',
  },
  {
    id: 'sports-role',
    roleTitle: 'Active Recovery Session Lead',
    focusArea: 'Fictional Role Label',
    responsibilities: [
      'Handles sports recovery consultation enquiries',
      'Welcomes recreational athletes during early/late windows',
      'Coordinates follow-up slot requests',
    ],
    accent: 'oat',
  },
  {
    id: 'workplace-role',
    roleTitle: 'Workplace Education Liaison',
    focusArea: 'Fictional Role Label',
    responsibilities: [
      'Responds to office and team movement briefing enquiries',
      'Organises group timing options with team coordinators',
      'Shares studio capability notes for planning',
    ],
    accent: 'warmblue',
  },
];

export const PREFERRED_SLOTS: SlotPreference[] = [
  {
    id: 'weekday-morning',
    dayWindow: 'Weekday Morning',
    timeWindow: '8:30 AM – 11:30 AM',
    availabilityNote: 'Illustrative demo window',
  },
  {
    id: 'weekday-afternoon',
    dayWindow: 'Weekday Afternoon',
    timeWindow: '12:30 PM – 4:00 PM',
    availabilityNote: 'Illustrative demo window',
  },
  {
    id: 'weekday-evening',
    dayWindow: 'Weekday Evening',
    timeWindow: '4:30 PM – 7:30 PM',
    availabilityNote: 'Illustrative demo window',
  },
  {
    id: 'weekend-morning',
    dayWindow: 'Weekend Morning',
    timeWindow: '9:00 AM – 12:30 PM',
    availabilityNote: 'Illustrative demo window',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'demo-nature',
    question: 'Is LEO Physiotherapy a real clinic website or a demo?',
    answer:
      'This is a fictional business website demo created by Legendary One to showcase a calm, conversion-focused landing page design for a physiotherapy and rehabilitation centre. All staff role labels, service examples, and appointment windows are illustrative placeholders.',
  },
  {
    id: 'enquiry-vs-booking',
    question: 'Does submitting the form confirm an actual appointment?',
    answer:
      'No. In this demo, submitting the form only generates a local on-screen preview inside your browser so you can review how a consultation enquiry works. No data is transmitted, no booking is created, and no payment is requested.',
  },
  {
    id: 'what-to-include',
    question: 'What details should I include in an enquiry preview?',
    answer:
      'Only minimal preference details are accepted: your name or alias, a preferred contact method with placeholder info, the service pathway you are curious about, and a preferred time window. Please do not enter sensitive medical history, diagnoses, or identity documents.',
  },
  {
    id: 'medical-advice',
    question: 'Can this website provide medical advice, triage, or exercise plans?',
    answer:
      'No. This landing page is strictly informational and does not offer medical diagnoses, symptoms triage, medication guidance, recovery timelines, or personalised exercise prescriptions.',
  },
  {
    id: 'live-deployment',
    question: 'How would a real clinic use this template later?',
    answer:
      'A business owner can update src/config/siteConfig.ts with verified clinic contact details, location, operating hours, real practitioner credentials, and authorised studio photography, and connect the enquiry form to a secure, compliant booking or email service.',
  },
];
