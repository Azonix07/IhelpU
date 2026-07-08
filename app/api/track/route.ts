import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TYPE_LABELS: Record<string, string> = {
  'number-plate': 'HSRP Number Plate',
  'bus-ticket': 'Bus Ticket Booking',
  'air-ticket': 'Air Ticket Booking',
  'insurance-quote': 'Insurance Quote',
  'document-request': 'Document / Government Service',
  'bill-payment': 'Bill Payment',
  'generic-request': 'Service Request',
};

function labelFor(type: string) {
  return TYPE_LABELS[type] || type.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

const STATUS_LABELS: Record<string, string> = {
  pending: 'Received',
  confirmed: 'Confirmed',
  processing: 'Processing',
  ready: 'Ready',
  delivered: 'Delivered',
  completed: 'Completed',
};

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
        type: labelFor(doc.type),
        status: STATUS_LABELS[doc.status] || doc.status,
        timeline,
      },
    });
  } catch (err) {
    console.error('Track lookup failed:', err);
    return NextResponse.json({ found: false });
  }
}
