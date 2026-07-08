import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ServiceRequest } from '@/lib/models/ServiceRequest';
import { sendAdminMail, sendCustomerMail, emailLayout } from '@/lib/mail';
import { generateRequestId } from '@/lib/utils';
import { getSession } from '@/lib/auth/guards';
import { savePrintFile } from '@/lib/print/storage';
import { computePrintPrice, DEFAULT_PRINT_OPTIONS, PAPER_LABELS, type PrintOptions, type PrintFileMeta } from '@/lib/pricing/print';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_FILE = 20 * 1024 * 1024; // 20MB
const MAX_TOTAL = 40 * 1024 * 1024; // 40MB
const MAX_FILES = 15;

interface OrderPayload {
  name?: string;
  phone?: string;
  email?: string;
  pickup?: string;
  notes?: string;
  options?: Partial<PrintOptions>;
  files?: PrintFileMeta[];
}

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid upload.' }, { status: 400 });
  }

  let order: OrderPayload;
  try {
    order = JSON.parse((form.get('order') as string) || '{}');
  } catch {
    return NextResponse.json({ error: 'Invalid order data.' }, { status: 400 });
  }

  const name = String(order.name || '').trim();
  const phone = String(order.phone || '').trim();
  if (!name || !phone) {
    return NextResponse.json({ error: 'Name and phone are required.' }, { status: 400 });
  }

  const uploaded = form.getAll('files').filter((f): f is File => f instanceof File);
  if (uploaded.length === 0) {
    return NextResponse.json({ error: 'Please attach at least one PDF.' }, { status: 400 });
  }
  if (uploaded.length > MAX_FILES) {
    return NextResponse.json({ error: `Please attach at most ${MAX_FILES} files.` }, { status: 400 });
  }
  const totalSize = uploaded.reduce((s, f) => s + f.size, 0);
  if (uploaded.some((f) => f.size > MAX_FILE) || totalSize > MAX_TOTAL) {
    return NextResponse.json({ error: 'Files are too large (max 20MB each, 40MB total).' }, { status: 413 });
  }

  const options: PrintOptions = { ...DEFAULT_PRINT_OPTIONS, ...(order.options || {}) };
  const clientFiles = order.files || [];
  const requestId = generateRequestId('PRT');

  // Store files (best-effort) and build refs, pairing with client-supplied page counts by index.
  const fileRefs: { name: string; size: number; pages: number; url?: string }[] = [];
  for (let i = 0; i < uploaded.length; i++) {
    const f = uploaded[i];
    const pages = clientFiles[i]?.pages ?? 0;
    let url: string | undefined;
    try {
      const buffer = Buffer.from(await f.arrayBuffer());
      const storedName = await savePrintFile(requestId, f.name, buffer);
      url = `/api/admin/prints/${requestId}/${encodeURIComponent(storedName)}`;
    } catch (err) {
      console.error('Print file store failed:', err);
    }
    fileRefs.push({ name: f.name, size: f.size, pages, url });
  }

  const priceInput: PrintFileMeta[] = fileRefs.map((r) => ({ name: r.name, size: r.size, pages: r.pages }));
  const price = computePrintPrice(priceInput, options);

  const session = await getSession();
  const now = new Date();

  const record = {
    requestId,
    userId: session?.sub,
    type: 'print-order',
    name,
    phone,
    email: order.email?.trim() || session?.email || undefined,
    status: 'pending' as const,
    data: {
      files: fileRefs,
      options,
      paperLabel: PAPER_LABELS[options.paper],
      pickup: order.pickup || undefined,
      notes: order.notes || undefined,
      totalPages: price.totalPages,
      copies: options.copies,
      estimatedTotal: price.total,
    },
    timeline: [{ status: 'Order Received', message: 'Your print order was received and is queued for printing.', date: now }],
  };

  try {
    await connectDB();
    await ServiceRequest.create(record);
  } catch (err) {
    console.error('Print order save failed:', err);
  }

  const optSummary = `${options.color === 'color' ? 'Colour' : 'B&W'} · ${options.size} · ${options.side === 'double' ? 'Double-side' : 'Single-side'} · ${options.copies} ${options.copies > 1 ? 'copies' : 'copy'}${options.spiral ? ' · Spiral' : ''}${options.staple ? ' · Stapled' : ''}`;

  // Admin notification
  try {
    await sendAdminMail({
      subject: `🖨️ New print order — ${name} (${requestId}) · ₹${price.total}`,
      html: emailLayout(
        'New Student Print Order',
        `<p><strong>${requestId}</strong> · ₹${price.total}</p>
         <p>${fileRefs.length} file(s), ${price.totalPages} pages × ${options.copies} = ${price.printedPages} printed pages</p>
         <p>${optSummary}</p>
         <ul>${fileRefs.map((f) => `<li>${f.name} — ${f.pages} pages${f.url ? ` — <a href="${process.env.NEXT_PUBLIC_SITE_URL || ''}${f.url}">download</a>` : ' (not stored)'}</li>`).join('')}</ul>
         <p>Customer: ${name} · ${phone}${order.email ? ` · ${order.email}` : ''}</p>
         ${order.pickup ? `<p>Pickup: ${order.pickup}</p>` : ''}
         ${order.notes ? `<p>Notes: ${order.notes}</p>` : ''}`
      ),
    });
  } catch (err) {
    console.error('Print admin mail failed:', err);
  }

  // Customer confirmation
  if (record.email) {
    const trackUrl = `${process.env.NEXT_PUBLIC_SITE_URL || ''}/track?id=${requestId}`;
    sendCustomerMail({
      to: record.email,
      subject: `Print order received — ${requestId}`,
      html: emailLayout(
        'Your documents are being prepared 🖨️',
        `<p>Hi ${name},</p>
         <p>We received your print order. We'll notify you when it's ready for pickup.</p>
         <p>Order ID: <strong>${requestId}</strong> · Estimated total: <strong>₹${price.total}</strong></p>
         <p>${optSummary}</p>
         <p style="margin:20px 0"><a href="${trackUrl}" style="background:#2a4ee8;color:#fff;text-decoration:none;padding:10px 20px;border-radius:10px;font-weight:600;display:inline-block">Track your order</a></p>`
      ),
    }).catch(() => {});
  }

  return NextResponse.json({ success: true, requestId, total: price.total });
}
