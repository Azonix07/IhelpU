import { SiteSettingsModel } from '@/lib/models/SiteSettings';

// One-time seed markers, stored on the SiteSettings singleton (data.<flag>).
// Lets us auto-import code defaults (tours, services) into the DB the first
// time an admin opens a section, without re-seeding after intentional deletes.

export async function isSeeded(flag: string): Promise<boolean> {
  const doc = await SiteSettingsModel.findOne({ key: 'site' })
    .lean<{ data?: Record<string, unknown> }>();
  return Boolean(doc?.data?.[flag]);
}

export async function markSeeded(flag: string): Promise<void> {
  await SiteSettingsModel.updateOne(
    { key: 'site' },
    { $set: { [`data.${flag}`]: true } },
    { upsert: true }
  );
}
