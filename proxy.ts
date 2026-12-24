import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE, isValidSession } from '@/lib/auth';

// Runs before every request: pages, photos, videos and data.
// Everything is locked unless it is on this short list.
const open = new Set(['/', '/api/login', '/photos/tharchaw-login-1600.webp']);
const isOpen = (path: string) =>
  open.has(path) || path.startsWith('/_next/static/') || (process.env.NODE_ENV === 'development' && path.startsWith('/_next/'));

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const signedIn = isValidSession(request.cookies.get(COOKIE)?.value);

  if (signedIn && path === '/') return NextResponse.redirect(new URL('/home', request.url));
  if (signedIn || isOpen(path)) return NextResponse.next();
  if (path.startsWith('/api/') || path.includes('.')) return new NextResponse('Please sign in', { status: 401, headers: { 'Cache-Control': 'no-store' } });
  return NextResponse.redirect(new URL('/', request.url));
}
