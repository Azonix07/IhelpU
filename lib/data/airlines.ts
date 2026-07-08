// Indian airlines + popular airports for live ticket preview

export type Airline = {
  code: string;
  name: string;
  bg: string;        // Tailwind class for header background
  text: string;      // Tailwind class for header text color
  accent: string;    // Accent color for highlights (hex or tailwind color)
  callsign: string;
  motto?: string;
};

export const airlines: Airline[] = [
  {
    code: '6E',
    name: 'IndiGo',
    bg: 'bg-[#0a3a8a]',
    text: 'text-white',
    accent: '#0a3a8a',
    callsign: 'IFLY',
    motto: 'On-time. Hassle-free.',
  },
  {
    code: 'AI',
    name: 'Air India',
    bg: 'bg-[#c8102e]',
    text: 'text-white',
    accent: '#c8102e',
    callsign: 'AIRINDIA',
    motto: 'The truly Indian experience.',
  },
  {
    code: 'UK',
    name: 'Vistara',
    bg: 'bg-[#4b286d]',
    text: 'text-white',
    accent: '#4b286d',
    callsign: 'VISTARA',
    motto: 'Fly the new feeling.',
  },
  {
    code: 'SG',
    name: 'SpiceJet',
    bg: 'bg-[#cc0000]',
    text: 'text-white',
    accent: '#cc0000',
    callsign: 'SPICEJET',
    motto: 'Flying for everyone.',
  },
  {
    code: 'QP',
    name: 'Akasa Air',
    bg: 'bg-[#ff6c00]',
    text: 'text-white',
    accent: '#ff6c00',
    callsign: 'AKASA',
    motto: "It's your sky.",
  },
  {
    code: 'IX',
    name: 'Air India Express',
    bg: 'bg-[#e54c1d]',
    text: 'text-white',
    accent: '#e54c1d',
    callsign: 'EXPRESS',
    motto: 'Express joy of flying.',
  },
];

export type Airport = {
  code: string;
  city: string;
  name: string;
};

export const airports: Airport[] = [
  { code: 'COK', city: 'Kochi', name: 'Cochin International Airport' },
  { code: 'TRV', city: 'Trivandrum', name: 'Thiruvananthapuram Intl Airport' },
  { code: 'CCJ', city: 'Calicut', name: 'Calicut International Airport' },
  { code: 'BLR', city: 'Bangalore', name: 'Kempegowda International Airport' },
  { code: 'DEL', city: 'Delhi', name: 'Indira Gandhi International Airport' },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj Intl' },
  { code: 'MAA', city: 'Chennai', name: 'Chennai International Airport' },
  { code: 'HYD', city: 'Hyderabad', name: 'Rajiv Gandhi International Airport' },
  { code: 'CCU', city: 'Kolkata', name: 'Netaji Subhas Chandra Bose Intl' },
  { code: 'PNQ', city: 'Pune', name: 'Pune International Airport' },
  { code: 'GOI', city: 'Goa', name: 'Dabolim Airport' },
  { code: 'AMD', city: 'Ahmedabad', name: 'Sardar Vallabhbhai Patel Intl' },
  { code: 'JAI', city: 'Jaipur', name: 'Jaipur International Airport' },
  { code: 'LKO', city: 'Lucknow', name: 'Chaudhary Charan Singh Intl' },
  { code: 'DXB', city: 'Dubai', name: 'Dubai International Airport' },
  { code: 'SHJ', city: 'Sharjah', name: 'Sharjah International Airport' },
  { code: 'DOH', city: 'Doha', name: 'Hamad International Airport' },
  { code: 'AUH', city: 'Abu Dhabi', name: 'Zayed International Airport' },
  { code: 'SIN', city: 'Singapore', name: 'Changi Airport' },
  { code: 'KUL', city: 'Kuala Lumpur', name: 'Kuala Lumpur International' },
];

export type TravelClass = 'Economy' | 'Premium Economy' | 'Business' | 'First';
export const travelClasses: TravelClass[] = ['Economy', 'Premium Economy', 'Business', 'First'];

// =========== BUS OPERATORS ===========
export type BusOperator = {
  code: string;
  name: string;
  bg: string;
  text: string;
  accent: string;
  tagline?: string;
};

export const busOperators: BusOperator[] = [
  {
    code: 'KSRTC',
    name: 'Kerala SRTC',
    bg: 'bg-[#c41e3a]',
    text: 'text-white',
    accent: '#c41e3a',
    tagline: 'Aanavandi · Kerala State Road Transport',
  },
  {
    code: 'KALLADA',
    name: 'Kallada Travels',
    bg: 'bg-[#1e40af]',
    text: 'text-white',
    accent: '#1e40af',
    tagline: 'South India Premium Buses',
  },
  {
    code: 'SETC',
    name: 'Tamil Nadu SETC',
    bg: 'bg-[#1e5e1e]',
    text: 'text-white',
    accent: '#1e5e1e',
    tagline: 'State Express Transport',
  },
  {
    code: 'KPN',
    name: 'KPN Travels',
    bg: 'bg-[#7c2d12]',
    text: 'text-white',
    accent: '#7c2d12',
    tagline: 'Reliable South Travels',
  },
  {
    code: 'SRS',
    name: 'SRS Travels',
    bg: 'bg-[#854d0e]',
    text: 'text-white',
    accent: '#854d0e',
    tagline: 'Comfortable Long Distance',
  },
  {
    code: 'PARVEEN',
    name: 'Parveen Travels',
    bg: 'bg-[#0d5c63]',
    text: 'text-white',
    accent: '#0d5c63',
    tagline: 'Premium AC Sleeper',
  },
];

export type BusType = 'Seater' | 'Semi-Sleeper' | 'AC Sleeper' | 'Non-AC Sleeper' | 'Volvo Multi-Axle';
export const busTypes: BusType[] = [
  'Seater',
  'Semi-Sleeper',
  'AC Sleeper',
  'Non-AC Sleeper',
  'Volvo Multi-Axle',
];

export const busRoutes: { from: string; to: string }[] = [
  { from: 'Kodungallur', to: 'Bangalore' },
  { from: 'Kodungallur', to: 'Chennai' },
  { from: 'Kodungallur', to: 'Hyderabad' },
  { from: 'Kodungallur', to: 'Mumbai' },
  { from: 'Kodungallur', to: 'Mysore' },
  { from: 'Thrissur', to: 'Bangalore' },
  { from: 'Thrissur', to: 'Chennai' },
  { from: 'Kochi', to: 'Bangalore' },
  { from: 'Kochi', to: 'Trivandrum' },
  { from: 'Kochi', to: 'Coimbatore' },
];

// Helper: pretty time format
export function formatFlightTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export function formatFlightDate(d: string): string {
  if (!d) return '';
  const date = new Date(d);
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}
