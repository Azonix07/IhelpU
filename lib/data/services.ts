// Default service catalog — used as the seed / fallback when the admin hasn't
// customized services in the CMS yet. Icons are stored as string names (see
// lib/icons.ts) so the catalog can be persisted in the DB and passed to client
// components.

export type ServiceColor = 'blue' | 'orange' | 'green' | 'red';

export type ServiceCategory = {
  id: string;
  title: string;
  short: string;
  color: ServiceColor;
  iconName: string;
  description: string;
  services: ServiceItem[];
};

export type OnlineFlow =
  | 'number-plate'
  | 'insurance-quote'
  | 'ticket-booking'
  | 'document-request'
  | 'bill-payment'
  | 'generic-request';

export type ServiceItem = {
  _id?: string;
  slug: string;
  categoryId?: string;
  title: string;
  description: string;
  iconName: string;
  onlineAvailable: boolean;
  onlineFlow?: OnlineFlow;
  estimatedDays?: string;
  startingPrice?: number;
  order?: number;
  active?: boolean;
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'insurance',
    title: 'Insurance Services',
    short: 'Insurance',
    color: 'blue',
    iconName: 'Shield',
    description: 'Auto, health, life & general insurance with the best rates from top insurers. We compare policies so you get perfect coverage at the lowest premium.',
    services: [
      { slug: 'auto-car-insurance', title: 'Auto / Car Insurance', description: 'Best rates for car insurance with comprehensive coverage and zero-depreciation add-ons.', iconName: 'Car', onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '1 day', startingPrice: 2499 },
      { slug: 'auto-taxi-insurance', title: 'Auto Taxi Insurance', description: 'Specialized plans for taxi and commercial passenger vehicles.', iconName: 'Car', onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '1–2 days', startingPrice: 4999 },
      { slug: 'two-wheeler-insurance', title: 'Two-Wheeler Insurance', description: 'Affordable coverage for motorcycle or scooter with quick processing.', iconName: 'Bike', onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: 'Same day', startingPrice: 749 },
      { slug: 'commercial-vehicle-insurance', title: 'Commercial Vehicle Insurance', description: 'Complete insurance solutions for trucks, buses, and commercial fleets.', iconName: 'Truck', onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '2–3 days', startingPrice: 8999 },
      { slug: 'health-insurance', title: 'Health Insurance', description: 'Protect your family with comprehensive health coverage from top insurers.', iconName: 'Heart', onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '2–3 days', startingPrice: 3499 },
      { slug: 'life-insurance', title: 'Life Insurance', description: 'Term & whole life plans from LIC and private insurers.', iconName: 'Shield', onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '3–5 days', startingPrice: 5000 },
      { slug: 'general-insurance', title: 'General Insurance', description: 'Home, shop, and travel insurance solutions.', iconName: 'Shield', onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '2–3 days', startingPrice: 1999 },
    ],
  },
  {
    id: 'travel',
    title: 'Travel & Ticketing',
    short: 'Travel',
    color: 'orange',
    iconName: 'Plane',
    description: 'Domestic & international air tickets, bus bookings, and curated tour packages at the best fares with 24/7 support.',
    services: [
      { slug: 'domestic-air-ticket', title: 'Domestic Air Ticket', description: 'Best fares for domestic flights across all airlines.', iconName: 'Plane', onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: 'Instant', startingPrice: 1999 },
      { slug: 'international-air-ticket', title: 'International Air Ticket', description: 'International flight bookings with visa assistance.', iconName: 'Globe', onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: '1–2 days', startingPrice: 15000 },
      { slug: 'bus-booking', title: 'Bus Booking', description: 'KSRTC, private, and inter-state bus tickets.', iconName: 'Bus', onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: 'Instant', startingPrice: 200 },
      { slug: 'tour-packages', title: 'Tour Packages', description: 'Curated domestic and international vacation packages.', iconName: 'TicketCheck', onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: '2–3 days', startingPrice: 9999 },
    ],
  },
  {
    id: 'government',
    title: 'Government Services',
    short: 'Govt Services',
    color: 'green',
    iconName: 'Building2',
    description: 'Passport, voter ID, ration card, birth/death certificates, RTO services, and all e-governance work handled professionally.',
    services: [
      { slug: 'passport-services', title: 'Passport Services', description: 'New passport applications, renewal, and tatkal processing.', iconName: 'ScrollText', onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '7–15 days', startingPrice: 1500 },
      { slug: 'voter-id', title: 'Voter ID', description: 'New voter ID, corrections, and address changes.', iconName: 'IdCard', onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '7–10 days', startingPrice: 300 },
      { slug: 'ration-card', title: 'Ration Card', description: 'New ration card, additions, and corrections.', iconName: 'FileText', onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '15–30 days', startingPrice: 500 },
      { slug: 'certificates', title: 'Certificates', description: 'Birth, death, income, caste, and other certificates.', iconName: 'Award', onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '5–10 days', startingPrice: 200 },
      { slug: 'fancy-number', title: 'Fancy Number Booking', description: 'Reserve premium & fancy KL-47 registration numbers — we handle the booking.', iconName: 'Car', onlineAvailable: true, onlineFlow: 'number-plate', estimatedDays: '3–7 days', startingPrice: 600 },
      { slug: 'aadhaar-services', title: 'Aadhaar Services', description: 'New Aadhaar enrollment, update, and corrections.', iconName: 'IdCard', onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '3–5 days', startingPrice: 100 },
    ],
  },
  {
    id: 'financial',
    title: 'Financial Services',
    short: 'Financial',
    color: 'red',
    iconName: 'Banknote',
    description: 'Bill payments, loan assistance, mobile/DTH recharge, and online payment services for all your financial needs.',
    services: [
      { slug: 'bill-payments', title: 'Bill Payments', description: 'Electricity, water, gas, phone, and broadband bill payments.', iconName: 'Receipt', onlineAvailable: true, onlineFlow: 'bill-payment', estimatedDays: 'Instant', startingPrice: 10 },
      { slug: 'loan-assistance', title: 'Loan Assistance', description: 'Personal, home, vehicle, and business loan guidance.', iconName: 'CreditCard', onlineAvailable: true, onlineFlow: 'generic-request', estimatedDays: '5–15 days', startingPrice: 500 },
      { slug: 'recharge', title: 'Mobile / DTH Recharge', description: 'Instant recharge for all operators and DTH providers.', iconName: 'Smartphone', onlineAvailable: true, onlineFlow: 'bill-payment', estimatedDays: 'Instant', startingPrice: 10 },
    ],
  },
];

/** Category metadata (without services) — the fixed 4 groups used by the CMS. */
export const SERVICE_CATEGORY_META = serviceCategories.map(({ services, ...meta }) => meta);

/** All default services, flattened, each tagged with its categoryId. */
export function defaultServiceItems(): ServiceItem[] {
  return serviceCategories.flatMap((c, ci) =>
    c.services.map((s, si) => ({ ...s, categoryId: c.id, order: ci * 100 + si, active: true }))
  );
}

export function getAllServices(): ServiceItem[] {
  return serviceCategories.flatMap((c) => c.services);
}

export function getOnlineServices(): ServiceItem[] {
  return getAllServices().filter((s) => s.onlineAvailable);
}
