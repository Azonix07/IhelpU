import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';
import { getSession } from '@/lib/auth/guards';
import { sendCustomerMail, emailLayout } from '@/lib/mail';
import { isRequestStatus, STATUS_TIMELINE, STATUS_LABELS, typeLabel, type RequestStatus } from '@/lib/constants/requests';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireAdminApi() {
  const session = await getSession();
  return session?.role === 'admin' ? session : null;
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdminApi())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    await connectDB();
    const doc = await ServiceRequest.findById(params.id).lean();
    if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ request: { ...doc, _id: String((doc as { _id: unknown })._id) } });
  } catch (err) {
    console.error('Admin request detail failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdminApi())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  let body: { status?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }

  const status = body.status;
  if (!isRequestStatus(status)) {
    return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
  }
  const preset = STATUS_TIMELINE[status as RequestStatus];
  const message = (body.message || '').trim() || preset.message;

  try {
    await connectDB();
    const doc = await ServiceRequest.findById(params.id);
    if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    doc.status = status;
    doc.timeline.push({ status: preset.label, message, date: new Date() });
    await doc.save();

    // Notify the customer (best-effort) — never fail the response on mail error.
    if (doc.email) {
      const trackUrl = `${process.env.NEXT_PUBLIC_SITE_URL || ''}/track?id=${doc.requestId}`;
      sendCustomerMail({
        to: doc.email,
        subject: `Update on your ${typeLabel(doc.type)} — ${STATUS_LABELS[status as RequestStatus]}`,
        html: emailLayout(
          `Your request is now: ${STATUS_LABELS[status as RequestStatus]}`,
          `<p style="color:#374151;font-size:15px">Hi ${doc.name},</p>
           <p style="color:#374151;font-size:15px">${message}</p>
           <p style="color:#374151;font-size:15px">Tracking ID: <strong>${doc.requestId}</strong></p>
           <p style="margin:20px 0"><a href="${trackUrl}" style="background:#2a4ee8;color:#fff;text-decoration:none;padding:10px 20px;border-radius:10px;font-weight:600;display:inline-block">Track your request</a></p>`
        ),
      }).catch(() => {});
    }

    return NextResponse.json({ success: true, status: doc.status });
  } catch (err) {
    console.error('Admin request update failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}
