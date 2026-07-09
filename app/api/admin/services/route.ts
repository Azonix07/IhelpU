import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Service } from '@/lib/models/Service';
import { getSession } from '@/lib/auth/guards';
import { sanitizeService } from '@/lib/validation/service';
import { defaultServiceItems } from '@/lib/data/services';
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
    // First time the admin opens this section, import the code defaults so the
    // existing services are editable. Guarded so intentional deletes stick.
    const count = await Service.countDocuments({});
    if (count === 0 && !(await isSeeded('servicesSeeded'))) {
      await Service.insertMany(defaultServiceItems());
      await markSeeded('servicesSeeded');
    }
    const items = await Service.find({}).sort({ categoryId: 1, order: 1, createdAt: 1 }).lean();
    return NextResponse.json({ items: items.map((i) => ({ ...i, _id: String(i._id) })) });
  } catch (err) {
    console.error('Admin services list failed:', err);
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
  const data = sanitizeService(body);
  if (!data.title) return NextResponse.json({ error: 'Title is required.' }, { status: 400 });
  try {
    await connectDB();
    if (!body.order) {
      const count = await Service.countDocuments({ categoryId: data.categoryId });
      data.order = count + 1;
    }
    const created = await Service.create(data);
    return NextResponse.json({ success: true, item: { ...created.toObject(), _id: String(created._id) } });
  } catch (err) {
    console.error('Create service failed:', err);
    return NextResponse.json({ error: 'Could not create service.' }, { status: 503 });
  }
}
