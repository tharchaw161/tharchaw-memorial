import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE } from '@/lib/auth';

export function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/', request.url), 303);
  response.cookies.delete(COOKIE);
  return response;
}
