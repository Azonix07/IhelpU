import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { TourPackage } from '@/lib/models/TourPackage';
import { getSession } from '@/lib/auth/guards';
import { sanitizeTour } from '@/lib/validation/tour';
import { DEFAULT_TOURS } from '@/lib/data/tours';
import { isSeeded, markSeeded } from '@/lib/seed-marker';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireAdmin() {
  const session = await getSession();
  return session?.role === 'admin';
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    await connectDB();
    // First time the admin opens this section, import the built-in packages so
    // they show up and can be edited. Guarded so intentional deletes stick.
    const count = await TourPackage.countDocuments({});
    if (count === 0 && !(await isSeeded('toursSeeded'))) {
      await TourPackage.insertMany(DEFAULT_TOURS);
      await markSeeded('toursSeeded');
    }
    const items = await TourPackage.find({}).sort({ order: 1, createdAt: 1 }).lean();
    return NextResponse.json({ items: items.map((i) => ({ ...i, _id: String(i._id) })) });
  } catch (err) {
    console.error('Admin tours list failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }
  const data = sanitizeTour(body);
  if (!data.title) return NextResponse.json({ error: 'Title is required.' }, { status: 400 });
  try {
    await connectDB();
    if (!body.order) {
      const count = await TourPackage.countDocuments({});
      data.order = count + 1;
    }
    const created = await TourPackage.create(data);
    return NextResponse.json({ success: true, item: { ...created.toObject(), _id: String(created._id) } });
  } catch (err) {
    console.error('Create tour failed:', err);
    return NextResponse.json({ error: 'Could not create package.' }, { status: 503 });
  }
}
