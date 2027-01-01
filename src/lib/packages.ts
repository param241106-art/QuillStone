export interface PublishingPackage {
  name: string;
  tagline: string;
  /** in the currency set in config/site.ts, e.g. 24999. Shows a "Get a quote" link when omitted. */
  price?: number;
  /** shown above the feature list, e.g. "Everything in Essential, plus:" */
  includes?: string;
  features: string[];
  popular?: boolean;
}

// No prices for now: every card shows "Get a quote" instead. To publish a price
// later, add it as a number (e.g. price: 24999); it is shown in SITE.currency (INR).
export const PACKAGES: PublishingPackage[] = [
  {
    name: 'Essential',
    tagline: 'For manuscripts that are nearly there.',
    includes: 'What’s included:',
    features: [
      'Proofreading',
      'Custom eBook front cover design',
      'EPUB & print-ready PDF formatting',
      'One ISBN',
      'Amazon KDP setup',
    ],
  },
  {
    name: 'Premium',
    tagline: 'The complete path from draft to print.',
    popular: true,
    includes: 'Everything in Essential, plus:',
    features: [
      'Copy editing',
      'Full wraparound print cover (front, spine, back)',
      'ISBNs for every format',
      'Metadata, blurb & BISAC optimization',
      'IngramSpark & Draft2Digital distribution',
    ],
  },
  {
    name: 'Elite',
    tagline: 'Full-service publishing, start to finish.',
    includes: 'Everything in Premium, plus:',
    features: [
      'Developmental editing',
      'Manuscript prep & beta reader guidance',
      'Author website setup',
      'Advance review team & launch campaign',
      'Targeted ad campaign setup',
    ],
  },
];

/** Choices for the "package" field on the manuscript submission form. */
export const NOT_SURE = 'Not sure yet';
export const PACKAGE_CHOICES = [...PACKAGES.map((p) => p.name), NOT_SURE];

/**
 * The individual services, as the site already describes them (see
 * PublishingProcess). Listed on the quote form and in the service catalogue.
 */
export const PUBLISHING_SERVICES = [
  'Editing & proofreading',
  'Cover design',
  'Formatting & typesetting',
  'ISBN & metadata',
  'Distribution (Amazon KDP, IngramSpark, Draft2Digital)',
  'Book marketing & launch',
];

/** Shared by Products & Services, both enquiry forms and the service catalogue. */
export const CREATIVE_SERVICES = [
  {
    id: 'advertisements',
    name: 'Advertisements',
    description: 'What should people remember about your brand? We develop the concept, script and visuals for an ad that gets your message across in seconds.',
    action: 'Discuss an advertisement',
  },
  {
    id: 'short-films',
    name: 'Short films',
    description: 'A conversation, a chance meeting or a single decision can carry a whole film. We help you build a short script around that moment and find the right ending.',
    action: 'Discuss a short film',
  },
  {
    id: 'feature-films',
    name: 'Feature films',
    description: 'Bring us a premise, a novel or a screenplay in progress. We work with you on the characters, structure and scenes that sustain a feature-length story.',
    action: 'Discuss a feature film',
  },
  {
    id: 'marketing',
    name: 'Brand & marketing',
    description: 'We help you define your brand’s voice and identity, plan content for the channels your audience uses and measure the response.',
    action: 'Request a proposal',
  },
];
