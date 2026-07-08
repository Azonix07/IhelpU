import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE, verifySession } from '@/lib/auth/session';

// Edge runtime. Only imports the jose-based session helper (no bcrypt/mongoose).

function loginRedirect(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = '/login';
  url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
  return NextResponse.redirect(url);
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);

  // Admin API — JSON responses, defense-in-depth (each route also re-checks).
  if (pathname.startsWith('/api/admin')) {
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (session.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    return NextResponse.next();
  }

  // Admin pages — must be an admin.
  if (pathname.startsWith('/admin')) {
    if (!session) return loginRedirect(req);
    if (session.role !== 'admin') {
      const url = req.nextUrl.clone();
      url.pathname = '/';
      url.search = '';
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Customer dashboard — any signed-in user.
  if (pathname.startsWith('/dashboard')) {
    if (!session) return loginRedirect(req);
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/api/admin/:path*'],
};
