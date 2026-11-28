import type { Env } from '../env';

export interface Subscriber {
  id: number;
  email: string;
  status: 'pending' | 'confirmed' | 'unsubscribed';
  marketing: number;
  consent_at: string | null;
  terms_at: string;
  source: 'web' | 'discord' | 'whatsapp';
  genres: string;
  discord_id: string | null;
  confirmed_at: string | null;
  lang: 'es' | 'en';
}

export function getSubscriberById(env: Env, id: number) {
  return env.DB.prepare('SELECT * FROM subscribers WHERE id = ?').bind(id).first<Subscriber>();
}

export function getSubscriberByEmail(env: Env, email: string) {
  return env.DB.prepare('SELECT * FROM subscribers WHERE email = ?').bind(email).first<Subscriber>();
}

/** Adds a genre to the comma-separated list, without duplicates. */
export function addGenre(genres: string, genre: string): string {
  const set = new Set(genres.split(',').filter(Boolean));
  set.add(genre);
  return [...set].join(',');
}

/** Basic sanity check; the confirmation email is the real validation. */
export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return null;
  return email;
}
