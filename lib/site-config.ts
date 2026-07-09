// Central editable site configuration. DEFAULT_SETTINGS is the source of truth
// for defaults; the admin can override any field via the Site Settings CMS, and
// getSettings() (lib/content.ts) merges the saved overrides over these defaults.

export interface SiteSettings {
  businessName: string;
  tagline: string;
  phoneDisplay: string; // "+91 70123 17336"
  phoneE164: string; // "+917012317336" (for tel: links)
  whatsapp: string; // "917012317336" (for wa.me links)
  email: string;
  addressLine: string;
  city: string; // short locality, e.g. "Kodungallur, Thrissur"
  hoursText: string;
  hoursShort: string;
  mapLat: number;
  mapLng: number;
  mapLink: string;
  ratingValue: string;
  reviewCount: string;
  facebook: string;
  instagram: string;
  youtube: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  businessName: 'I Help You Online Kendram',
  tagline: 'Your trusted helper for insurance, travel & government work.',
  phoneDisplay: '+91 70123 17336',
  phoneE164: '+917012317336',
  whatsapp: '917012317336',
  email: 'ihelpyoukdr@gmail.com',
  addressLine: 'SHIPU BUILDING, opposite J J Castle, North nada, Kodungallur, Kerala 680664',
  city: 'Kodungallur, Thrissur',
  hoursText: 'Mon – Sat · 9 AM – 6 PM',
  hoursShort: 'Mon–Sat · 9 AM – 6 PM',
  mapLat: 10.228724,
  mapLng: 76.1988517,
  mapLink: 'https://maps.app.goo.gl/oyknczr5peabXHdz5',
  ratingValue: '4.9',
  reviewCount: '720',
  facebook: '',
  instagram: '',
  youtube: '',
  announcementEnabled: false,
  announcementText: '',
  announcementLink: '',
};

export const SETTINGS_FIELDS: {
  group: string;
  fields: { key: keyof SiteSettings; label: string; type?: 'text' | 'textarea' | 'number' | 'toggle'; hint?: string }[];
}[] = [
  {
    group: 'Business',
    fields: [
      { key: 'businessName', label: 'Business name' },
      { key: 'tagline', label: 'Tagline', type: 'textarea' },
    ],
  },
  {
    group: 'Contact',
    fields: [
      { key: 'phoneDisplay', label: 'Phone (display)', hint: 'e.g. +91 70123 17336' },
      { key: 'phoneE164', label: 'Phone (tel link)', hint: 'e.g. +917012317336' },
      { key: 'whatsapp', label: 'WhatsApp number', hint: 'digits only, e.g. 917012317336' },
      { key: 'email', label: 'Email' },
    ],
  },
  {
    group: 'Location & Hours',
    fields: [
      { key: 'addressLine', label: 'Full address', type: 'textarea' },
      { key: 'city', label: 'Short locality', hint: 'e.g. Kodungallur, Thrissur' },
      { key: 'hoursText', label: 'Working hours' },
      { key: 'hoursShort', label: 'Working hours (short)' },
      { key: 'mapLat', label: 'Map latitude', type: 'number' },
      { key: 'mapLng', label: 'Map longitude', type: 'number' },
      { key: 'mapLink', label: 'Google Maps link' },
    ],
  },
  {
    group: 'Reputation',
    fields: [
      { key: 'ratingValue', label: 'Google rating', hint: 'e.g. 4.9' },
      { key: 'reviewCount', label: 'Review count', hint: 'e.g. 720' },
    ],
  },
  {
    group: 'Social links',
    fields: [
      { key: 'facebook', label: 'Facebook URL' },
      { key: 'instagram', label: 'Instagram URL' },
      { key: 'youtube', label: 'YouTube URL' },
    ],
  },
  {
    group: 'Announcement banner',
    fields: [
      { key: 'announcementEnabled', label: 'Show announcement banner', type: 'toggle' },
      { key: 'announcementText', label: 'Announcement text' },
      { key: 'announcementLink', label: 'Announcement link (optional)' },
    ],
  },
];
