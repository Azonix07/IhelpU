import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { SiteSettingsModel } from '@/lib/models/SiteSettings';
import { getSession } from '@/lib/auth/guards';
import { getSettings } from '@/lib/content';
import { DEFAULT_SETTINGS, type SiteSettings } from '@/lib/site-config';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NUMBER_KEYS: (keyof SiteSettings)[] = ['mapLat', 'mapLng'];
const BOOL_KEYS: (keyof SiteSettings)[] = ['announcementEnabled'];
const ALL_KEYS = Object.keys(DEFAULT_SETTINGS) as (keyof SiteSettings)[];

export async function GET() {
  const session = await getSession();
  if (session?.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const settings = await getSettings();
  return NextResponse.json({ settings, defaults: DEFAULT_SETTINGS });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (session?.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }

  // Coerce & whitelist known keys only.
  const clean: Record<string, unknown> = {};
  for (const key of ALL_KEYS) {
    if (!(key in body)) continue;
    const raw = body[key];
    if (NUMBER_KEYS.includes(key)) clean[key] = Number(raw) || 0;
    else if (BOOL_KEYS.includes(key)) clean[key] = Boolean(raw);
    else clean[key] = typeof raw === 'string' ? raw.trim() : String(raw ?? '');
  }

  try {
    await connectDB();
    const existing = await SiteSettingsModel.findOne({ key: 'site' });
    const merged = { ...(existing?.data || {}), ...clean };
    await SiteSettingsModel.findOneAndUpdate({ key: 'site' }, { key: 'site', data: merged }, { upsert: true, new: true });
    return NextResponse.json({ success: true, settings: { ...DEFAULT_SETTINGS, ...merged } });
  } catch (err) {
    console.error('Save settings failed:', err);
    return NextResponse.json({ error: 'Could not save settings.' }, { status: 503 });
  }
}
