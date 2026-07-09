// Default tour packages — used as the seed / fallback when the admin hasn't
// created any in the CMS yet. Shape mirrors the TourPackage model.

export interface TourItem {
  _id?: string;
  title: string;
  duration: string;
  price: number;
  persons: string;
  rating: number;
  highlights: string[];
  emoji: string;
  intl: boolean;
  image?: string; // optional custom banner; falls back to domestic/international
  hasImage?: boolean; // set by the admin list endpoint (which omits the heavy image)
  order?: number;
  active?: boolean;
}

export const TOUR_DOMESTIC_IMG = '/images/tour-domestic.png';
export const TOUR_INTERNATIONAL_IMG = '/images/tour-international.png';

export const DEFAULT_TOURS: TourItem[] = [
  { title: 'Kerala Backwaters', duration: '3 Days / 2 Nights', price: 9999, persons: '2-6', rating: 4.8, highlights: ['Alleppey Houseboat', 'Kumarakom', 'Munnar Drive'], emoji: '🌴', intl: false, order: 1, active: true },
  { title: 'Manali & Shimla', duration: '5 Days / 4 Nights', price: 18999, persons: '2-8', rating: 4.9, highlights: ['Rohtang Pass', 'Mall Road', 'Solang Valley'], emoji: '🏔️', intl: false, order: 2, active: true },
  { title: 'Goa Beach Holiday', duration: '4 Days / 3 Nights', price: 14999, persons: '2-6', rating: 4.7, highlights: ['Beach Resorts', 'Water Sports', 'Nightlife'], emoji: '🏖️', intl: false, order: 3, active: true },
  { title: 'Rajasthan Heritage', duration: '6 Days / 5 Nights', price: 24999, persons: '2-10', rating: 4.8, highlights: ['Jaipur', 'Udaipur', 'Jodhpur'], emoji: '🏰', intl: false, order: 4, active: true },
  { title: 'Ooty & Kodaikanal', duration: '4 Days / 3 Nights', price: 12999, persons: '2-6', rating: 4.6, highlights: ['Botanical Garden', 'Doddabetta Peak', 'Boating'], emoji: '⛰️', intl: false, order: 5, active: true },
  { title: 'Dubai Shopping', duration: '5 Days / 4 Nights', price: 45999, persons: '2-4', rating: 4.9, highlights: ['Burj Khalifa', 'Desert Safari', 'Shopping Malls'], emoji: '🌇', intl: true, order: 6, active: true },
];

export function tourImage(t: Pick<TourItem, 'image' | 'intl'>): string {
  return t.image || (t.intl ? TOUR_INTERNATIONAL_IMG : TOUR_DOMESTIC_IMG);
}
