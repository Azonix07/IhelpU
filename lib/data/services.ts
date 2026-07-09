import {
  Shield, Plane, Building2, Banknote, Car, Bike, Truck, Heart,
  ScrollText, Globe, Bus, TicketCheck, Receipt, CreditCard,
  Smartphone, FileText, IdCard, Award, type LucideIcon,
} from 'lucide-react';

export type ServiceCategory = {
  id: string;
  title: string;
  short: string;
  color: 'blue' | 'orange' | 'green' | 'red';
  icon: LucideIcon;
  description: string;
  services: ServiceItem[];
};

export type ServiceItem = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  onlineAvailable: boolean;
  onlineFlow?: 'number-plate' | 'insurance-quote' | 'ticket-booking' | 'document-request' | 'bill-payment' | 'generic-request';
  estimatedDays?: string;
  startingPrice?: number;
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'insurance',
    title: 'Insurance Services',
    short: 'Insurance',
    color: 'blue',
    icon: Shield,
    description: 'Auto, health, life & general insurance with the best rates from top insurers. We compare policies so you get perfect coverage at the lowest premium.',
    services: [
      { slug: 'auto-car-insurance', title: 'Auto / Car Insurance', description: 'Best rates for car insurance with comprehensive coverage and zero-depreciation add-ons.', icon: Car, onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '1 day', startingPrice: 2499 },
      { slug: 'auto-taxi-insurance', title: 'Auto Taxi Insurance', description: 'Specialized plans for taxi and commercial passenger vehicles.', icon: Car, onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '1–2 days', startingPrice: 4999 },
      { slug: 'two-wheeler-insurance', title: 'Two-Wheeler Insurance', description: 'Affordable coverage for motorcycle or scooter with quick processing.', icon: Bike, onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: 'Same day', startingPrice: 749 },
      { slug: 'commercial-vehicle-insurance', title: 'Commercial Vehicle Insurance', description: 'Complete insurance solutions for trucks, buses, and commercial fleets.', icon: Truck, onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '2–3 days', startingPrice: 8999 },
      { slug: 'health-insurance', title: 'Health Insurance', description: 'Protect your family with comprehensive health coverage from top insurers.', icon: Heart, onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '2–3 days', startingPrice: 3499 },
      { slug: 'life-insurance', title: 'Life Insurance', description: 'Term & whole life plans from LIC and private insurers.', icon: Shield, onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '3–5 days', startingPrice: 5000 },
      { slug: 'general-insurance', title: 'General Insurance', description: 'Home, shop, and travel insurance solutions.', icon: Shield, onlineAvailable: true, onlineFlow: 'insurance-quote', estimatedDays: '2–3 days', startingPrice: 1999 },
    ],
  },
  {
    id: 'travel',
    title: 'Travel & Ticketing',
    short: 'Travel',
    color: 'orange',
    icon: Plane,
    description: 'Domestic & international air tickets, bus bookings, and curated tour packages at the best fares with 24/7 support.',
    services: [
      { slug: 'domestic-air-ticket', title: 'Domestic Air Ticket', description: 'Best fares for domestic flights across all airlines.', icon: Plane, onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: 'Instant', startingPrice: 1999 },
      { slug: 'international-air-ticket', title: 'International Air Ticket', description: 'International flight bookings with visa assistance.', icon: Globe, onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: '1–2 days', startingPrice: 15000 },
      { slug: 'bus-booking', title: 'Bus Booking', description: 'KSRTC, private, and inter-state bus tickets.', icon: Bus, onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: 'Instant', startingPrice: 200 },
      { slug: 'tour-packages', title: 'Tour Packages', description: 'Curated domestic and international vacation packages.', icon: TicketCheck, onlineAvailable: true, onlineFlow: 'ticket-booking', estimatedDays: '2–3 days', startingPrice: 9999 },
    ],
  },
  {
    id: 'government',
    title: 'Government Services',
    short: 'Govt Services',
    color: 'green',
    icon: Building2,
    description: 'Passport, voter ID, ration card, birth/death certificates, RTO services, and all e-governance work handled professionally.',
    services: [
      { slug: 'passport-services', title: 'Passport Services', description: 'New passport applications, renewal, and tatkal processing.', icon: ScrollText, onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '7–15 days', startingPrice: 1500 },
      { slug: 'voter-id', title: 'Voter ID', description: 'New voter ID, corrections, and address changes.', icon: IdCard, onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '7–10 days', startingPrice: 300 },
      { slug: 'ration-card', title: 'Ration Card', description: 'New ration card, additions, and corrections.', icon: FileText, onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '15–30 days', startingPrice: 500 },
      { slug: 'certificates', title: 'Certificates', description: 'Birth, death, income, caste, and other certificates.', icon: Award, onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '5–10 days', startingPrice: 200 },
      { slug: 'fancy-number', title: 'Fancy Number Booking', description: 'Reserve premium & fancy KL-47 registration numbers — we handle the booking.', icon: Car, onlineAvailable: true, onlineFlow: 'number-plate', estimatedDays: '3–7 days', startingPrice: 600 },
      { slug: 'aadhaar-services', title: 'Aadhaar Services', description: 'New Aadhaar enrollment, update, and corrections.', icon: IdCard, onlineAvailable: true, onlineFlow: 'document-request', estimatedDays: '3–5 days', startingPrice: 100 },
    ],
  },
  {
    id: 'financial',
    title: 'Financial Services',
    short: 'Financial',
    color: 'red',
    icon: Banknote,
    description: 'Bill payments, loan assistance, mobile/DTH recharge, and online payment services for all your financial needs.',
    services: [
      { slug: 'bill-payments', title: 'Bill Payments', description: 'Electricity, water, gas, phone, and broadband bill payments.', icon: Receipt, onlineAvailable: true, onlineFlow: 'bill-payment', estimatedDays: 'Instant', startingPrice: 10 },
      { slug: 'loan-assistance', title: 'Loan Assistance', description: 'Personal, home, vehicle, and business loan guidance.', icon: CreditCard, onlineAvailable: true, onlineFlow: 'generic-request', estimatedDays: '5–15 days', startingPrice: 500 },
      { slug: 'recharge', title: 'Mobile / DTH Recharge', description: 'Instant recharge for all operators and DTH providers.', icon: Smartphone, onlineAvailable: true, onlineFlow: 'bill-payment', estimatedDays: 'Instant', startingPrice: 10 },
    ],
  },
];

export function getAllServices(): ServiceItem[] {
  return serviceCategories.flatMap((c) => c.services);
}

export function getOnlineServices(): ServiceItem[] {
  return getAllServices().filter((s) => s.onlineAvailable);
}
