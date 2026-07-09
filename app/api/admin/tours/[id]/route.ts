import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { TourPackage } from '@/lib/models/TourPackage';
import { getSession } from '@/lib/auth/guards';
import { sanitizeTour } from '@/lib/validation/tour';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireAdmin() {
  const session = await getSession();
  return session?.role === 'admin';
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    await connectDB();
    const item = await TourPackage.findById(params.id).lean();
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ item: { ...item, _id: String((item as { _id: unknown })._id) } });
  } catch (err) {
    console.error('Get tour failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }
  const data = sanitizeTour(body);
  if (!data.title) return NextResponse.json({ error: 'Title is required.' }, { status: 400 });
  try {
    await connectDB();
    const updated = await TourPackage.findByIdAndUpdate(params.id, data, { new: true }).lean();
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, item: { ...updated, _id: String((updated as { _id: unknown })._id) } });
  } catch (err) {
    console.error('Update tour failed:', err);
    return NextResponse.json({ error: 'Could not update package.' }, { status: 503 });
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    await connectDB();
    const deleted = await TourPackage.findByIdAndDelete(params.id);
    if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Delete tour failed:', err);
    return NextResponse.json({ error: 'Could not delete package.' }, { status: 503 });
  }
}
