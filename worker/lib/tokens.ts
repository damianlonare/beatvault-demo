import type { Env } from '../env';
import { now } from './http';

export type TokenKind = 'confirm' | 'download' | 'unsubscribe';

export interface TokenRow {
  token_hash: string;
  subscriber_id: number;
  kind: TokenKind;
  beat_slug: string | null;
  expires_at: string | null;
  used_at: string | null;
}

function base64url(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Creates a random token, stores only its hash, and returns the raw token. */
export async function issueToken(
  env: Env,
  subscriberId: number,
  kind: TokenKind,
  opts: { beatSlug?: string | null; expiresAt?: string | null } = {},
): Promise<string> {
  const raw = base64url(crypto.getRandomValues(new Uint8Array(32)));
  await env.DB.prepare(
    'INSERT INTO tokens (token_hash, subscriber_id, kind, beat_slug, expires_at) VALUES (?, ?, ?, ?, ?)',
  )
    .bind(await sha256Hex(raw), subscriberId, kind, opts.beatSlug ?? null, opts.expiresAt ?? null)
    .run();
  return raw;
}

/** Returns the token row if it exists, has the right kind and has not expired. */
export async function findToken(env: Env, raw: string | null, kind: TokenKind): Promise<TokenRow | null> {
  if (!raw || raw.length > 100) return null;
  const row = await env.DB.prepare('SELECT * FROM tokens WHERE token_hash = ? AND kind = ?')
    .bind(await sha256Hex(raw), kind)
    .first<TokenRow>();
  if (!row) return null;
  if (row.expires_at && row.expires_at < now()) return null;
  return row;
}

export async function markUsed(env: Env, tokenHash: string): Promise<void> {
  await env.DB.prepare('UPDATE tokens SET used_at = ? WHERE token_hash = ? AND used_at IS NULL')
    .bind(now(), tokenHash)
    .run();
}
