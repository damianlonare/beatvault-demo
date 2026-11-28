import type { APIRoute } from 'astro';
import { getBeats } from '../lib/beats';

// Built to dist/beats-index.json. The Worker reads it to know which beats
// exist, which are free, and where each file lives in R2.
export const GET: APIRoute = async () => {
  const beats = await getBeats();
  const index = Object.fromEntries(
    beats.map((b) => [b.id, { title: b.data.title, genre: b.data.genre, file: b.data.file, free: b.data.free }]),
  );
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
};
