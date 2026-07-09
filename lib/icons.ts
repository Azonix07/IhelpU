// Icon registry — lets us store an icon as a plain string name in the DB / pass
// it across the server→client boundary, then resolve it back to a Lucide
// component for rendering. Used by the Services CMS.

import {
  Shield, Plane, Building2, Banknote, Car, Bike, Truck, Heart,
  ScrollText, Globe, Bus, TicketCheck, Receipt, CreditCard,
  Smartphone, FileText, IdCard, Award, Landmark, Home, Wallet,
  Phone, Package, MapPin, Briefcase, GraduationCap, Wifi, Zap,
  type LucideIcon,
} from 'lucide-react';

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  Shield, Plane, Building2, Banknote, Car, Bike, Truck, Heart,
  ScrollText, Globe, Bus, TicketCheck, Receipt, CreditCard,
  Smartphone, FileText, IdCard, Award, Landmark, Home, Wallet,
  Phone, Package, MapPin, Briefcase, GraduationCap, Wifi, Zap,
};

// Names offered in the admin icon picker.
export const SERVICE_ICON_NAMES = Object.keys(SERVICE_ICONS);

/** Resolve an icon name to a Lucide component, defaulting to Shield. */
export function serviceIcon(name?: string): LucideIcon {
  return (name && SERVICE_ICONS[name]) || Shield;
}
