/**
 * Venture Summit West 2027 registration content, checked on 10 December 2026
 * against the rendered official startup, investor and general registration pages.
 * These are displayed ticket/package amounts before additional checkout fees.
 * Calendar dates below are editorial labels, not automatic price-expiry rules.
 */
export type RegistrationCategoryId = 'startups' | 'investors' | 'general';
export type RegistrationTierId = 'silver' | 'gold' | 'platinum';

export interface RegistrationTier {
  id: RegistrationTierId;
  name: string;
  description: string;
  attendees: 1 | 3;
  quantityLabel: string;
  unit: 'per ticket' | 'per package';
  featured: boolean;
  benefits: readonly string[];
}

export interface RegistrationPass extends RegistrationTier {
  price: number;
  fullPrice: number;
}

export interface RegistrationCategory {
  id: RegistrationCategoryId;
  label: string;
  description: string;
  sourceUrl: string;
  checkoutUrl: string;
  passes: readonly RegistrationPass[];
}

const silverBenefits = [
  'Access to Workshops',
  'Access to Startup Pitches',
  'Access to Panels',
  'Dedicated Networking Breaks',
  'Discounted Hotel Rates *While they last',
] as const;

const goldBenefits = [
  ...silverBenefits,
  'Access to Event App',
  'Digital Event Guide',
  'Access to Matchmaking',
  'Opening Reception',
  'Email Support',
] as const;

const platinumBenefits = [
  ...goldBenefits,
  'Early Access to Networking *7 days before Gold ticket holders',
  'VIP Seating | Main Stage',
  'Priority Email Support',
] as const;

export const registrationTiers: readonly RegistrationTier[] = [
  {
    id: 'silver',
    name: 'Silver',
    description: 'Access to the summit’s core program.',
    attendees: 1,
    quantityLabel: '1 attendee',
    unit: 'per ticket',
    featured: false,
    benefits: silverBenefits,
  },
  {
    id: 'gold',
    name: 'Gold',
    description: 'Summit access, matchmaking and the opening reception.',
    attendees: 1,
    quantityLabel: '1 attendee',
    unit: 'per ticket',
    featured: true,
    benefits: goldBenefits,
  },
  {
    id: 'platinum',
    name: 'Platinum',
    description: 'Premium access for three attendees, with earlier networking and VIP seating.',
    attendees: 3,
    quantityLabel: '3 attendees included',
    unit: 'per package',
    featured: false,
    benefits: platinumBenefits,
  },
];

type TierPrices = readonly [number, number, number];

function passesWithPrices(prices: TierPrices, fullPrices: TierPrices): RegistrationPass[] {
  return registrationTiers.map((tier, index) => ({
    ...tier,
    price: prices[index],
    fullPrice: fullPrices[index],
  }));
}

const startupDescriptions: Record<RegistrationTierId, string> = {
  silver: 'Base ticket, grants access to the summit.',
  gold: 'Full Access Ticket, grants full access to the summit.',
  platinum: 'Team Premium Access Package, grants premium access for three attendees to the summit.',
};

export const registrationCategories: readonly RegistrationCategory[] = [
  {
    id: 'startups',
    label: 'Startups',
    description: 'For founders and startup teams joining the summit.',
    sourceUrl: 'https://www.youngstartup.com/events/vsw27/registration/startups',
    checkoutUrl: 'https://www.youngstartup.com/events/vsw27/registration/startups',
    passes: passesWithPrices([397, 497, 1297], [797, 897, 1697]).map(pass => ({
      ...pass,
      quantityLabel: pass.attendees === 3 ? 'Includes 3 Tickets' : pass.quantityLabel,
      description: startupDescriptions[pass.id],
    })),
  },
  {
    id: 'investors',
    label: 'Investors',
    description: 'For investors joining the venture community at the summit.',
    sourceUrl: 'https://www.youngstartup.com/events/vsw27/registration/investors',
    checkoutUrl: 'https://www.youngstartup.com/events/vsw27/registration/investors',
    passes: passesWithPrices([497, 597, 1397], [897, 997, 1797]),
  },
  {
    id: 'general',
    label: 'General',
    description: 'For professionals, partners and other summit attendees.',
    sourceUrl: 'https://www.youngstartup.com/events/vsw27/registration/general',
    checkoutUrl: 'https://www.youngstartup.com/events/vsw27/registration/general',
    passes: passesWithPrices([597, 697, 1897], [997, 1097, 2297]),
  },
];

export const registrationPricingMeta = {
  eventId: 'vsw27',
  checkedOn: '2026-12-10',
  sourceUrls: registrationCategories.map(category => category.sourceUrl),
  feesNote: 'Additional fees apply. Review your final total at checkout.',
} as const;

export const registrationSchedule: readonly {
  id: string;
  label: string;
  endDate: string | null;
  displayDate: string;
}[] = [
  { id: 'super-early-bird', label: 'Super Early Bird', endDate: '2027-03-25', displayDate: 'Through March 25' },
  { id: 'early-bird', label: 'Early Bird', endDate: '2027-04-15', displayDate: 'Through April 15' },
  { id: 'final-savings', label: 'Final Savings', endDate: '2027-05-06', displayDate: 'Through May 6' },
  { id: 'full-price', label: 'Full Price', endDate: null, displayDate: 'Standard rate' },
];

// Highlight the inclusive deadline in the summit's local calendar. Ticket
// amounts and the checkout URL remain independent of this display state.
export function activeRegistrationStage(localDay: string, summitEnd: string) {
  if (localDay > summitEnd) return undefined;
  return registrationSchedule.find(stage => !stage.endDate || localDay <= stage.endDate);
}

export const registrationBenefitRows: readonly {
  id: string;
  label: string;
  silver: string;
  gold: string;
  platinum: string;
}[] = [
  { id: 'attendees', label: 'Attendees included', silver: '1', gold: '1', platinum: '3' },
  { id: 'workshops', label: 'Workshops', silver: 'Included', gold: 'Included', platinum: 'Included' },
  { id: 'pitches', label: 'Startup pitches', silver: 'Included', gold: 'Included', platinum: 'Included' },
  { id: 'panels', label: 'Panels', silver: 'Included', gold: 'Included', platinum: 'Included' },
  { id: 'networking', label: 'Dedicated networking breaks', silver: 'Included', gold: 'Included', platinum: 'Included' },
  { id: 'hotels', label: 'Discounted hotel rates', silver: 'While available', gold: 'While available', platinum: 'While available' },
  { id: 'app', label: 'Event app', silver: 'Not listed', gold: 'Included', platinum: 'Included' },
  { id: 'guide', label: 'Digital event guide', silver: 'Not listed', gold: 'Included', platinum: 'Included' },
  { id: 'matchmaking', label: 'Matchmaking', silver: 'Not listed', gold: 'Included', platinum: 'Included' },
  { id: 'reception', label: 'Opening reception', silver: 'Not listed', gold: 'Included', platinum: 'Included' },
  { id: 'early-networking', label: 'Early networking access', silver: 'Not listed', gold: 'Not listed', platinum: '7 days before Gold ticket holders' },
  { id: 'vip-seating', label: 'Main-stage VIP seating', silver: 'Not listed', gold: 'Not listed', platinum: 'Included' },
  { id: 'email-support', label: 'Email support', silver: 'Not listed', gold: 'Included', platinum: 'Included' },
  { id: 'priority-email-support', label: 'Priority email support', silver: 'Not listed', gold: 'Not listed', platinum: 'Included' },
];
