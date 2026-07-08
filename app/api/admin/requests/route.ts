import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';
import { getSession } from '@/lib/auth/guards';
import { isRequestStatus } from '@/lib/constants/requests';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PAGE_SIZE = 20;

export async function GET(req: Request) {
  // Defense-in-depth (middleware already guards /api/admin/*).
  const session = await getSession();
  if (session?.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status') || '';
  const type = searchParams.get('type') || '';
  const q = (searchParams.get('q') || '').trim();
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  const filter: Record<string, unknown> = {};
  if (isRequestStatus(status)) filter.status = status;
  if (type) filter.type = type;
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ requestId: rx }, { name: rx }, { phone: rx }, { email: rx }];
  }

  try {
    await connectDB();
    const [items, total] = await Promise.all([
      ServiceRequest.find(filter)
        .select('requestId type name phone email status createdAt updatedAt')
        .sort({ createdAt: -1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .lean(),
      ServiceRequest.countDocuments(filter),
    ]);

    return NextResponse.json({
      items: items.map((i) => ({ ...i, _id: String(i._id) })),
      total,
      page,
      pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    });
  } catch (err) {
    console.error('Admin requests list failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}
