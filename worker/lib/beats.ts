import type { Env } from '../env';

export interface BeatInfo {
  title: string;
  genre: string;
  file: string; // R2 key
  free: boolean;
}

/** Reads dist/beats-index.json, which `astro build` generates from src/content/beats. */
export async function getBeatIndex(env: Env): Promise<Record<string, BeatInfo>> {
  const res = await env.ASSETS.fetch(new Request(new URL('/beats-index.json', env.SITE_URL)));
  if (!res.ok) return {};
  return res.json();
}

export async function getFreeBeat(env: Env, slug: string | null): Promise<(BeatInfo & { slug: string }) | null> {
  if (!slug) return null;
  const beat = (await getBeatIndex(env))[slug];
  return beat && beat.free ? { ...beat, slug } : null;
}
