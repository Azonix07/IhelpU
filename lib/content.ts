import { cache } from 'react';
import { connectDB } from '@/lib/mongodb';
import { SiteSettingsModel } from '@/lib/models/SiteSettings';
import { TourPackage } from '@/lib/models/TourPackage';
import { DEFAULT_SETTINGS, type SiteSettings } from '@/lib/site-config';
import { DEFAULT_TOURS, type TourItem } from '@/lib/data/tours';

// Server-only helpers. Best-effort: if the DB is unreachable, fall back to
// the hardcoded defaults so the public site always renders.

export const getSettings = cache(async (): Promise<SiteSettings> => {
  try {
    await connectDB();
    const doc = await SiteSettingsModel.findOne({ key: 'site' }).lean<{ data?: Partial<SiteSettings> }>();
    if (doc?.data) return { ...DEFAULT_SETTINGS, ...doc.data };
  } catch (err) {
    console.error('getSettings failed, using defaults:', err);
  }
  return DEFAULT_SETTINGS;
});

export const getTours = cache(async (opts: { includeInactive?: boolean } = {}): Promise<TourItem[]> => {
  try {
    await connectDB();
    const filter = opts.includeInactive ? {} : { active: true };
    const docs = await TourPackage.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    if (docs.length > 0) {
      return docs.map((d) => ({
        _id: String(d._id),
        title: d.title,
        duration: d.duration,
        price: d.price,
        persons: d.persons,
        rating: d.rating,
        highlights: d.highlights || [],
        emoji: d.emoji,
        intl: d.intl,
        image: d.image,
        order: d.order,
        active: d.active,
      }));
    }
  } catch (err) {
    console.error('getTours failed, using defaults:', err);
  }
  return opts.includeInactive ? DEFAULT_TOURS : DEFAULT_TOURS.filter((t) => t.active !== false);
});
