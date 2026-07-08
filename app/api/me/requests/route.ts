import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';
import { getSession } from '@/lib/auth/guards';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await connectDB();
    // Match by owner id (primary) OR the account email (captures pre-registration
    // guest submissions). Not phone — it is user-supplied on both sides.
    const or: Record<string, unknown>[] = [{ userId: session.sub }];
    if (session.email) or.push({ email: session.email });

    const items = await ServiceRequest.find({ $or: or })
      .select('requestId type status createdAt')
      .sort({ createdAt: -1 })
      .lean();

    let inProgress = 0;
    let completed = 0;
    for (const i of items) {
      if (['delivered', 'completed'].includes(i.status as string)) completed++;
      else inProgress++;
    }

    return NextResponse.json({
      items: items.map((i) => ({ ...i, _id: String(i._id) })),
      stats: { total: items.length, inProgress, completed },
    });
  } catch (err) {
    console.error('Dashboard requests failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}
