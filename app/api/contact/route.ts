import { NextResponse } from 'next/server';
import { sendAdminMail } from '@/lib/mail';
import { connectDB } from '@/lib/mongodb';
import { Lead, type LeadSource } from '@/lib/models/Lead';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SOURCES: LeadSource[] = ['contact', 'tour', 'enquiry'];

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

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const service = String(body.service || '').trim();
  const message = String(body.message || '').trim();
  const source: LeadSource = SOURCES.includes(body.source as LeadSource) ? (body.source as LeadSource) : 'contact';

  if (!name || !phone) {
    return NextResponse.json({ error: 'Name and phone are required.' }, { status: 400 });
  }

  // Persist the enquiry as a lead (best-effort) so it can be followed up in /admin.
  try {
    await connectDB();
    await Lead.create({ name, phone, email: email || undefined, service: service || undefined, message: message || undefined, source });
  } catch (err) {
    console.error('Lead save failed:', err);
  }

  try {
    await sendAdminMail({
      subject: `New enquiry from ${name}${service ? ` — ${service}` : ''}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:600px">
          <h2 style="color:#2a4ee8;margin:0 0 16px">New Website Enquiry</h2>
          <table style="border-collapse:collapse;width:100%;font-size:14px">
            <tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Name</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(name)}</td></tr>
            <tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Phone</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(phone)}</td></tr>
            ${service ? `<tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Service</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(service)}</td></tr>` : ''}
            ${message ? `<tr><td style="padding:6px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb">Message</td><td style="padding:6px 12px;border:1px solid #e5e7eb">${escapeHtml(message)}</td></tr>` : ''}
          </table>
        </div>
      `,
    });
  } catch (err) {
    console.error('Enquiry mail failed:', err);
    // Don't hard-fail the customer — the enquiry UI shows success and they can also call/WhatsApp.
  }

  return NextResponse.json({ success: true });
}
