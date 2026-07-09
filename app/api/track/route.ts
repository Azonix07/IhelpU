import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';
import { statusLabel, typeLabel } from '@/lib/constants/requests';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function fmtDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  if (isNaN(date.getTime())) return String(d);
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = (searchParams.get('id') || '').trim();

  if (!id) {
    return NextResponse.json({ found: false, error: 'Tracking ID is required.' }, { status: 400 });
  }

  try {
    await connectDB();
    const doc = await ServiceRequest.findOne({ requestId: id }).lean<{
      requestId: string;
      type: string;
      status: string;
      timeline?: Array<{ status: string; message: string; date: Date }>;
    }>();

    if (!doc) {
      return NextResponse.json({ found: false });
    }

    const timeline = (doc.timeline || [])
      .slice()
      .reverse()
      .map((t) => ({ status: t.status, message: t.message, date: fmtDate(t.date) }));

    return NextResponse.json({
      found: true,
      data: {
        requestId: doc.requestId,
        type: typeLabel(doc.type),
        status: statusLabel(doc.status),
        timeline,
      },
    });
  } catch (err) {
    console.error('Track lookup failed:', err);
    return NextResponse.json({ found: false });
  }
}
