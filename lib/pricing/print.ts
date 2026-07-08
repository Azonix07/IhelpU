// Transparent student print pricing (₹). Pure — safe to import on client & server.

export const PRINT_RATES = {
  perPage: { bw: 2, color: 8 } as const, // per A4 page
  sizeMultiplier: { A4: 1, A3: 2 } as const,
  paperMultiplier: { normal: 1, bond: 1.25, premium: 1.5, glossy: 2 } as const,
  spiralPerCopy: 30,
  staplePerCopy: 5,
  bulkThreshold: 100, // printed pages
  bulkDiscount: 0.1, // 10% off
};

export type ColorMode = 'bw' | 'color';
export type PrintSide = 'single' | 'double';
export type PaperSize = 'A4' | 'A3';
export type Orientation = 'portrait' | 'landscape';
export type PaperQuality = keyof typeof PRINT_RATES.paperMultiplier;

export interface PrintOptions {
  color: ColorMode;
  side: PrintSide;
  size: PaperSize;
  copies: number;
  orientation: Orientation;
  spiral: boolean;
  staple: boolean;
  paper: PaperQuality;
}

export interface PrintFileMeta {
  name: string;
  size: number; // bytes
  pages: number;
}

export interface PriceBreakdown {
  totalPages: number;
  printedPages: number;
  perPage: number;
  pageCost: number;
  bindingCost: number;
  subtotal: number;
  discount: number;
  total: number;
  bulkApplied: boolean;
}

export function computePrintPrice(files: PrintFileMeta[], o: PrintOptions): PriceBreakdown {
  const totalPages = files.reduce((sum, f) => sum + (f.pages || 0), 0);
  const copies = Math.max(1, o.copies || 1);
  const printedPages = totalPages * copies;

  const perPage = PRINT_RATES.perPage[o.color];
  const sizeMult = PRINT_RATES.sizeMultiplier[o.size];
  const paperMult = PRINT_RATES.paperMultiplier[o.paper] ?? 1;

  const pageCost = totalPages * perPage * sizeMult * paperMult * copies;
  const bindingCost = (o.spiral ? PRINT_RATES.spiralPerCopy : 0) * copies + (o.staple ? PRINT_RATES.staplePerCopy : 0) * copies;
  const subtotal = pageCost + bindingCost;

  const bulkApplied = printedPages > PRINT_RATES.bulkThreshold;
  const discount = bulkApplied ? subtotal * PRINT_RATES.bulkDiscount : 0;
  const total = Math.max(0, Math.round(subtotal - discount));

  return {
    totalPages,
    printedPages,
    perPage,
    pageCost: Math.round(pageCost),
    bindingCost,
    subtotal: Math.round(subtotal),
    discount: Math.round(discount),
    total,
    bulkApplied,
  };
}

export const DEFAULT_PRINT_OPTIONS: PrintOptions = {
  color: 'bw',
  side: 'single',
  size: 'A4',
  copies: 1,
  orientation: 'portrait',
  spiral: false,
  staple: false,
  paper: 'normal',
};

export const PAPER_LABELS: Record<PaperQuality, string> = {
  normal: 'Normal (75 GSM)',
  bond: 'Bond Paper (90 GSM)',
  premium: 'Premium (100 GSM)',
  glossy: 'Glossy Photo',
};
