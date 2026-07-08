import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';
import { getSession } from '@/lib/auth/guards';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getSession();
  if (session?.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    await connectDB();
    const [byStatusAgg, byTypeAgg, total, recent] = await Promise.all([
      ServiceRequest.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      ServiceRequest.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }]),
      ServiceRequest.countDocuments({}),
      ServiceRequest.find({})
        .select('requestId type name status createdAt')
        .sort({ createdAt: -1 })
        .limit(8)
        .lean(),
    ]);

    const byStatus: Record<string, number> = {};
    byStatusAgg.forEach((r: { _id: string; count: number }) => (byStatus[r._id] = r.count));
    const byType: Record<string, number> = {};
    byTypeAgg.forEach((r: { _id: string; count: number }) => (byType[r._id] = r.count));

    return NextResponse.json({
      total,
      byStatus,
      byType,
      recent: recent.map((r) => ({ ...r, _id: String(r._id) })),
    });
  } catch (err) {
    console.error('Admin stats failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}
