import { NextResponse, type NextRequest } from 'next/server';
import { checkLogin, COOKIE, createSession, isConfigured, SESSION_SECONDS } from '@/lib/auth';
import { tooMany } from '@/lib/limit';

const fail = (message: string, status: number) => NextResponse.json({ message }, { status });

export async function POST(request: NextRequest) {
  if (!isConfigured()) return fail('Sign-in is not set up yet.', 503);
  // 8 tries per visitor and 200 in total, every 15 minutes.
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (tooMany(`login:${visitor}`, 8, 15) || tooMany('login:everyone', 200, 15)) return fail('Too many tries. Please wait 15 minutes.', 429);

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const password = typeof body?.password === 'string' ? body.password.trim() : '';
  if (!name || !password || name.length > 100 || password.length > 200) return fail('Please fill in all fields', 400);
  if (!(await checkLogin(name, password))) return fail('Incorrect username or password', 401);

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE, createSession(), {
    httpOnly: true, // page scripts cannot read it
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
  return response;
}
