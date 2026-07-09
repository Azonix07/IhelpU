import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';
import { sendAdminMail, sendCustomerMail, emailLayout } from '@/lib/mail';
import { generateRequestId } from '@/lib/utils';
import { getSession } from '@/lib/auth/guards';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Human-friendly labels for the request "type" coming from the various designers/forms.
const TYPE_LABELS: Record<string, string> = {
  'number-plate': 'Fancy Number (KL-47)',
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

function renderDetails(data: Record<string, unknown>): string {
  const rows: string[] = [];
  for (const [key, value] of Object.entries(data)) {
    if (value == null || value === '') continue;
    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
    const rendered =
      typeof value === 'object' ? `<pre style="margin:0;font-family:monospace;font-size:12px">${escapeHtml(JSON.stringify(value, null, 2))}</pre>` : escapeHtml(String(value));
    rows.push(
      `<tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">${escapeHtml(label)}</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${rendered}</td></tr>`
    );
  }
  return rows.join('');
}

function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const { type, name, phone, email, ...rest } = body as {
    type?: string;
    name?: string;
    phone?: string;
    email?: string;
    [key: string]: unknown;
  };

  if (!type || !name || !phone) {
    return NextResponse.json({ error: 'Type, name, and phone are required.' }, { status: 400 });
  }

  const requestId = generateRequestId();
  const typeLabel = labelFor(type);
  const now = new Date();

  // Associate with the signed-in user (guests submit with userId undefined).
  const session = await getSession();

  const record = {
    requestId,
    userId: session?.sub,
    type,
    name: String(name),
    phone: String(phone),
    email: email ? String(email) : session?.email || undefined,
    status: 'pending' as const,
    data: rest,
    timeline: [
      { status: 'Request Received', message: 'We received your request and will confirm shortly.', date: now },
    ],
  };

  // Persist (best-effort) — a missing/unreachable DB should not block the customer.
  try {
    await connectDB();
    await ServiceRequest.create(record);
  } catch (err) {
    console.error('ServiceRequest save failed:', err);
  }

  // Notify the shop owner (best-effort).
  try {
    await sendAdminMail({
      subject: `New ${typeLabel} request — ${name} (${requestId})`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:600px">
          <h2 style="color:#2a4ee8;margin:0 0 8px">New Service Request</h2>
          <p style="color:#6b7280;margin:0 0 16px">Tracking ID: <strong>${requestId}</strong></p>
          <table style="border-collapse:collapse;width:100%;font-size:14px">
            <tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Service</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(typeLabel)}</td></tr>
            <tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Name</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(String(name))}</td></tr>
            <tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Phone</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(String(phone))}</td></tr>
            ${email ? `<tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Email</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(String(email))}</td></tr>` : ''}
            ${renderDetails(rest)}
          </table>
        </div>
      `,
    });
  } catch (err) {
    console.error('Admin mail failed:', err);
  }

  // Confirmation to the customer (best-effort).
  const customerEmail = record.email;
  if (customerEmail) {
    const trackUrl = `${process.env.NEXT_PUBLIC_SITE_URL || ''}/track?id=${requestId}`;
    sendCustomerMail({
      to: customerEmail,
      subject: `We received your ${typeLabel} request — ${requestId}`,
      html: emailLayout(
        'Request received ✅',
        `<p style="color:#374151;font-size:15px">Hi ${escapeHtml(String(name))},</p>
         <p style="color:#374151;font-size:15px">Thanks for your ${escapeHtml(typeLabel)} request. Our team will confirm on WhatsApp within 30 minutes during business hours.</p>
         <p style="color:#374151;font-size:15px">Your tracking ID is <strong>${requestId}</strong>.</p>
         <p style="margin:20px 0"><a href="${trackUrl}" style="background:#2a4ee8;color:#fff;text-decoration:none;padding:10px 20px;border-radius:10px;font-weight:600;display:inline-block">Track your request</a></p>`
      ),
    }).catch(() => {});
  }

  return NextResponse.json({ success: true, requestId });
}
