import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/models/User';
import { hashPassword } from '@/lib/auth/password';
import { signSession, sessionCookieOptions, SESSION_COOKIE } from '@/lib/auth/session';
import { registerSchema } from '@/lib/validation/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid input.', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const { name, email, phone, password } = parsed.data;

  try {
    await connectDB();
  } catch {
    return NextResponse.json({ error: 'Service unavailable. Please try again shortly.' }, { status: 503 });
  }

  const existing = await User.findOne({ email }).lean();
  if (existing) {
    return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);
  const user = await User.create({ name, email, phone, passwordHash, role: 'user' });

  const session = { sub: String(user._id), role: user.role as 'user' | 'admin', name: user.name, email: user.email };
  const token = await signSession(session);

  const res = NextResponse.json({
    user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
  });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}
