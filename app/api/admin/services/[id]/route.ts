import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Service } from '@/lib/models/Service';
import { getSession } from '@/lib/auth/guards';
import { sanitizeService } from '@/lib/validation/service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireAdmin() {
  const session = await getSession();
  return session?.role === 'admin';
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }
  const data = sanitizeService(body);
  if (!data.title) return NextResponse.json({ error: 'Title is required.' }, { status: 400 });
  try {
    await connectDB();
    const updated = await Service.findByIdAndUpdate(params.id, data, { new: true }).lean();
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, item: { ...updated, _id: String((updated as { _id: unknown })._id) } });
  } catch (err) {
    console.error('Update service failed:', err);
    return NextResponse.json({ error: 'Could not update service.' }, { status: 503 });
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    await connectDB();
    const deleted = await Service.findByIdAndDelete(params.id);
    if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Delete service failed:', err);
    return NextResponse.json({ error: 'Could not delete service.' }, { status: 503 });
  }
}
