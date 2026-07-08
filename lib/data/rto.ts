// Kerala RTO data — KL47 is the Kodungallur RTO code.
// HSRP plates follow format: KL-47-<series>-<number>
// Series progresses A → Z (skipping I, O), then AA → ZZ.

export type PlateSize = 'short' | 'long' | 'square';
export type PlateStyle = 'standard-hsrp' | 'bharat-bh' | 'fancy';
export type VehicleType = 'two-wheeler' | 'four-wheeler' | 'commercial' | 'taxi' | 'ev';

export const KODUNGALLUR_RTO = {
  code: 'KL-47',
  name: 'Kodungallur RTO',
  district: 'Thrissur',
  state: 'Kerala',
  location: 'Kodungallur, Kerala 680664',
};

// Simulated current series data (in production, pulled from VAHAN/Parivahan API)
export const currentSeries = {
  twoWheeler: {
    active: 'W',
    latest: 4287,
    closedSeries: ['A','B','C','D','E','F','G','H','J','K','L','M','N','P','Q','R','S','T','U','V'],
  },
  fourWheeler: {
    active: 'AT',
    latest: 1956,
    closedSeries: ['A','B','C','D','E','F','G','H','J','K','L','M','N','P','Q','R','S','T','U','V','W','X','Y','Z','AA','AB','AC','AD','AE','AF','AG','AH','AJ','AK','AL','AM','AN','AP','AQ','AR','AS'],
  },
  commercial: {
    active: 'F',
    latest: 612,
    closedSeries: ['A','B','C','D','E'],
  },
  taxi: {
    active: 'D',
    latest: 1124,
    closedSeries: ['A','B','C'],
  },
  ev: {
    active: 'B',
    latest: 384,
    closedSeries: ['A'],
  },
};

export type AvailabilityResult = {
  available: boolean;
  reason?: 'old-series' | 'taken' | 'invalid-format' | 'fancy-premium' | 'available';
  message: string;
  isFancy?: boolean;
  fancyPrice?: number;
};

const FANCY_PATTERNS: Array<{ test: (n: string) => boolean; tier: number; price: number; label: string }> = [
  { test: (n) => n === '0001' || n === '0007' || n === '0009', tier: 1, price: 250000, label: 'Single-digit premium (₹2,50,000)' },
  { test: (n) => /^000\d$/.test(n), tier: 2, price: 150000, label: 'Triple-zero (₹1,50,000)' },
  { test: (n) => /^00\d\d$/.test(n) && n !== '0000', tier: 3, price: 75000, label: 'Double-zero (₹75,000)' },
  { test: (n) => /^(\d)\1\1\1$/.test(n), tier: 4, price: 50000, label: 'Quadruple repeat e.g. 1111 (₹50,000)' },
  { test: (n) => /^(\d)(\d)\1\2$/.test(n) || /^(\d)(\d)\2\1$/.test(n), tier: 5, price: 25000, label: 'Mirror/palindrome (₹25,000)' },
  { test: (n) => /^\d{2}00$/.test(n) || /^\d{3}0$/.test(n), tier: 6, price: 12000, label: 'Trailing zero (₹12,000)' },
];

export function checkFancy(number: string): { isFancy: boolean; price: number; label?: string } {
  for (const p of FANCY_PATTERNS) {
    if (p.test(number)) return { isFancy: true, price: p.price, label: p.label };
  }
  return { isFancy: false, price: 0 };
}

export function isValidPlateNumber(number: string): boolean {
  return /^\d{4}$/.test(number);
}

export function isValidSeries(series: string): boolean {
  return /^[A-HJ-NP-Z]{1,2}$/.test(series);
}

export function checkAvailability(vehicleType: VehicleType, series: string, number: string): AvailabilityResult {
  if (!isValidPlateNumber(number)) {
    return { available: false, reason: 'invalid-format', message: 'Number must be exactly 4 digits (0001–9999).' };
  }
  if (!isValidSeries(series)) {
    return { available: false, reason: 'invalid-format', message: 'Series must be 1–2 capital letters (A–Z, excluding I and O).' };
  }

  const seriesMap: Record<VehicleType, typeof currentSeries.twoWheeler> = {
    'two-wheeler': currentSeries.twoWheeler,
    'four-wheeler': currentSeries.fourWheeler,
    commercial: currentSeries.commercial,
    taxi: currentSeries.taxi,
    ev: currentSeries.ev,
  };
  const data = seriesMap[vehicleType];

  if (data.closedSeries.includes(series.toUpperCase())) {
    return {
      available: false,
      reason: 'old-series',
      message: `Series ${series.toUpperCase()} is exhausted for ${vehicleTypeLabel(vehicleType)}. Current active series is "${data.active}".`,
    };
  }

  if (series.toUpperCase() !== data.active) {
    return {
      available: false,
      reason: 'old-series',
      message: `Only the active series "${data.active}" is being issued for ${vehicleTypeLabel(vehicleType)} right now.`,
    };
  }

  const num = parseInt(number, 10);
  if (num <= data.latest) {
    return {
      available: false,
      reason: 'taken',
      message: `Number ${data.active} ${number} has already been allotted (latest: ${data.active} ${data.latest.toString().padStart(4, '0')}). Choose a number > ${data.latest}.`,
    };
  }

  const fancy = checkFancy(number);
  if (fancy.isFancy) {
    return {
      available: true,
      reason: 'fancy-premium',
      message: `Premium / Fancy number — ${fancy.label}. Additional reservation fee applies.`,
      isFancy: true,
      fancyPrice: fancy.price,
    };
  }

  return {
    available: true,
    reason: 'available',
    message: `KL-47 ${data.active} ${number} is available for ${vehicleTypeLabel(vehicleType)}.`,
  };
}

export function vehicleTypeLabel(t: VehicleType) {
  switch (t) {
    case 'two-wheeler': return 'two-wheelers';
    case 'four-wheeler': return 'four-wheelers';
    case 'commercial': return 'commercial vehicles';
    case 'taxi': return 'taxis';
    case 'ev': return 'electric vehicles';
  }
}

export function suggestNumber(vehicleType: VehicleType): string {
  const seriesMap: Record<VehicleType, typeof currentSeries.twoWheeler> = {
    'two-wheeler': currentSeries.twoWheeler,
    'four-wheeler': currentSeries.fourWheeler,
    commercial: currentSeries.commercial,
    taxi: currentSeries.taxi,
    ev: currentSeries.ev,
  };
  const next = seriesMap[vehicleType].latest + 1 + Math.floor(Math.random() * 20);
  return Math.min(next, 9999).toString().padStart(4, '0');
}
