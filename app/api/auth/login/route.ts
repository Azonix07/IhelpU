import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/models/User';
import { comparePassword } from '@/lib/auth/password';
import { signSession, sessionCookieOptions, SESSION_COOKIE } from '@/lib/auth/session';
import { loginSchema } from '@/lib/validation/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid input.' }, { status: 400 });
  }
  const { email, password } = parsed.data;

  try {
    await connectDB();
  } catch {
    return NextResponse.json({ error: 'Service unavailable. Please try again shortly.' }, { status: 503 });
  }

  // Need the hash for this comparison only.
  const user = await User.findOne({ email }).select('+passwordHash');
  const ok = user && (await comparePassword(password, user.passwordHash));
  if (!user || !ok) {
    // Generic message — do not reveal whether the email exists.
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const token = await signSession({
    sub: String(user._id),
    role: user.role as 'user' | 'admin',
    name: user.name,
    email: user.email,
  });

  const res = NextResponse.json({
    user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
  });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}
