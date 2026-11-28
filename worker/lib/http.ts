import type { Env } from '../env';

/** 303 redirect to a path on this site (or an absolute URL). */
export function redirect(env: Env, to: string, headers: HeadersInit = {}): Response {
  const location = to.startsWith('http') ? to : new URL(to, env.SITE_URL).toString();
  return new Response(null, { status: 303, headers: { Location: location, ...headers } });
}

export function json(data: unknown, init: ResponseInit = {}): Response {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init.headers ?? {}) },
  });
}

export function text(body: string, status = 200): Response {
  return new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

export function now(): string {
  return new Date().toISOString();
}

export function inHours(hours: number): string {
  return new Date(Date.now() + hours * 3_600_000).toISOString();
}

export function getCookie(request: Request, name: string): string | null {
  const header = request.headers.get('Cookie') ?? '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}
