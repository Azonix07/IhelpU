import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/models/User';
import { hashPassword } from '@/lib/auth/password';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * One-time admin bootstrap. Creates (or promotes) the first admin from
 * ADMIN_EMAIL + ADMIN_SEED_PASSWORD, gated by ADMIN_BOOTSTRAP_TOKEN.
 * Self-disables once any admin exists.
 *
 *   curl -X POST /api/auth/bootstrap-admin -H 'x-bootstrap-token: <token>'
 */
export async function POST(req: Request) {
  const expected = process.env.ADMIN_BOOTSTRAP_TOKEN;
  if (!expected) {
    return NextResponse.json({ error: 'Admin bootstrap is disabled.' }, { status: 403 });
  }

  let provided = req.headers.get('x-bootstrap-token') || '';
  if (!provided) {
    try {
      const body = (await req.json()) as { token?: string };
      provided = body?.token || '';
    } catch {
      /* no JSON body */
    }
  }
  if (provided !== expected) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_SEED_PASSWORD;
  if (!email || !password) {
    return NextResponse.json({ error: 'ADMIN_EMAIL and ADMIN_SEED_PASSWORD must be set.' }, { status: 400 });
  }

  try {
    await connectDB();
  } catch {
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }

  const adminCount = await User.countDocuments({ role: 'admin' });
  if (adminCount > 0) {
    return NextResponse.json({ error: 'An admin already exists.' }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);
  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'admin';
    existing.passwordHash = passwordHash;
    await existing.save();
  } else {
    await User.create({ name: 'Administrator', email, passwordHash, role: 'admin' });
  }

  return NextResponse.json({ success: true, email });
}
