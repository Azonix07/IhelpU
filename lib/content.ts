import { cache } from 'react';
import { connectDB } from '@/lib/mongodb';
import { SiteSettingsModel } from '@/lib/models/SiteSettings';
import { TourPackage } from '@/lib/models/TourPackage';
import { Service } from '@/lib/models/Service';
import { DEFAULT_SETTINGS, type SiteSettings } from '@/lib/site-config';
import { DEFAULT_TOURS, type TourItem } from '@/lib/data/tours';
import {
  SERVICE_CATEGORY_META,
  defaultServiceItems,
  type ServiceCategory,
  type ServiceItem,
} from '@/lib/data/services';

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

// Fully serializable service items (icons are string names) — safe to fetch in
// a server component and pass to a client child.
export const getServiceItems = cache(
  async (opts: { includeInactive?: boolean } = {}): Promise<ServiceItem[]> => {
    try {
      await connectDB();
      const docs = await Service.find({}).sort({ order: 1, createdAt: 1 }).lean();
      if (docs.length > 0) {
        const items = docs.map((d) => ({
          _id: String(d._id),
          slug: d.slug,
          categoryId: d.categoryId,
          title: d.title,
          description: d.description || '',
          iconName: d.iconName || 'Shield',
          onlineAvailable: d.onlineAvailable,
          onlineFlow: d.onlineFlow,
          estimatedDays: d.estimatedDays,
          startingPrice: d.startingPrice,
          order: d.order,
          active: d.active,
        })) as ServiceItem[];
        return opts.includeInactive ? items : items.filter((s) => s.active !== false);
      }
    } catch (err) {
      console.error('getServiceItems failed, using defaults:', err);
    }
    const defaults = defaultServiceItems();
    return opts.includeInactive ? defaults : defaults.filter((s) => s.active !== false);
  }
);

// The public catalog: the fixed 4 category groups, each with its (DB-merged)
// service items nested under it.
export const getServiceCatalog = cache(
  async (opts: { includeInactive?: boolean } = {}): Promise<ServiceCategory[]> => {
    const items = await getServiceItems(opts);
    return SERVICE_CATEGORY_META.map((meta) => ({
      ...meta,
      services: items
        .filter((s) => (s.categoryId || 'insurance') === meta.id)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    }));
  }
);
