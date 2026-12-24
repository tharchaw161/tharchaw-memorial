// Server only. Never import this file from a 'use client' component.
import { createHmac, scrypt, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const COOKIE = 'tharchaw_session';
export const SESSION_SECONDS = 60 * 60 * 24 * 30;

function settings() {
  const hash = process.env.SITE_LOGIN_HASH ?? '';
  const secret = process.env.SESSION_SECRET ?? '';
  // Without proper settings nobody gets in.
  if (!/^[0-9a-f]{32}:[0-9a-f]{128}$/.test(hash) || secret.length < 32) return null;
  return { hash, secret };
}

export const isConfigured = () => settings() !== null;

export async function checkLogin(name: string, password: string): Promise<boolean> {
  const s = settings();
  if (!s) return false;
  const [salt, expected] = s.hash.split(':');
  const actual = await new Promise<Buffer>((done, fail) =>
    scrypt(`${name.toLowerCase()}\n${password}`, Buffer.from(salt, 'hex'), 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, key) => (error ? fail(error) : done(key))),
  );
  return timingSafeEqual(actual, Buffer.from(expected, 'hex'));
}

// The login hash is part of the signature, so a new password signs everybody out.
function sign(expires: string, s: { hash: string; secret: string }) {
  return createHmac('sha256', s.secret).update(`${s.hash}|${expires}`).digest();
}

export function createSession(): string {
  const s = settings();
  if (!s) throw new Error('Sign-in is not set up');
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, s).toString('hex')}`;
}

export function isValidSession(token: string | undefined): boolean {
  const s = settings();
  const match = /^(\d{13})\.([0-9a-f]{64})$/.exec(token ?? '');
  if (!s || !match || Number(match[1]) < Date.now()) return false;
  return timingSafeEqual(Buffer.from(match[2], 'hex'), sign(match[1], s));
}

// Second check inside pages and API routes, in case proxy.ts is ever changed by mistake.
export async function hasSession() {
  return isValidSession((await cookies()).get(COOKIE)?.value);
}
export async function requireSession() {
  if (!(await hasSession())) redirect('/');
}
