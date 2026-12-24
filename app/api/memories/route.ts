import { NextResponse, type NextRequest } from 'next/server';
import { hasSession } from '@/lib/auth';
import { tooMany } from '@/lib/limit';

// The browser talks only to this route. The database key stays on the server.
const PAGE = 20;
const fail = (status: number) => NextResponse.json({ error: true }, { status });

function database(query: string, init: RequestInit = {}) {
  const { SUPABASE_URL, SUPABASE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error('SUPABASE_URL and SUPABASE_KEY are not set');
  return fetch(`${SUPABASE_URL}/rest/v1/tharchaw_memories${query}`, {
    ...init,
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
    cache: 'no-store',
    signal: AbortSignal.timeout(12000),
  });
}

export async function GET(request: NextRequest) {
  if (!(await hasSession())) return fail(401);
  const offset = Number(request.nextUrl.searchParams.get('offset') ?? 0);
  if (!Number.isInteger(offset) || offset < 0) return fail(400);
  try {
    const response = await database(`?select=id,name,message,created_at&order=created_at.desc,id.desc&limit=${PAGE}&offset=${offset}`);
    if (!response.ok) throw new Error(`Database answered ${response.status}`);
    return NextResponse.json(await response.json(), { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Guestbook read failed:', error);
    return fail(502);
  }
}

export async function POST(request: NextRequest) {
  if (!(await hasSession())) return fail(401);
  const body = await request.json().catch(() => null);
  const id = typeof body?.id === 'string' ? body.id : '';
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id) || !name || !message || name.length > 80 || message.length > 3000) return fail(400);
  if (tooMany('memories', 30, 60)) return fail(429);
  try {
    const response = await database('', { method: 'POST', body: JSON.stringify({ id, name, message }) });
    // 409: this exact message was already saved by an earlier try.
    if (!response.ok && response.status !== 409) throw new Error(`Database answered ${response.status}`);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error('Guestbook save failed:', error);
    return fail(502);
  }
}
