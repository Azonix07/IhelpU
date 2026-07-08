import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Lead } from '@/lib/models/Lead';
import { getSession } from '@/lib/auth/guards';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PAGE_SIZE = 25;
const STATUSES = ['new', 'contacted', 'closed'];

export async function GET(req: Request) {
  const session = await getSession();
  if (session?.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status') || '';
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  const filter: Record<string, unknown> = {};
  if (STATUSES.includes(status)) filter.status = status;

  try {
    await connectDB();
    const [items, total] = await Promise.all([
      Lead.find(filter).sort({ createdAt: -1 }).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE).lean(),
      Lead.countDocuments(filter),
    ]);
    return NextResponse.json({
      items: items.map((i) => ({ ...i, _id: String(i._id) })),
      total,
      page,
      pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    });
  } catch (err) {
    console.error('Admin leads list failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}
