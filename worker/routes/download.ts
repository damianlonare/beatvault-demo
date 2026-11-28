import type { Env } from '../env';
import { getFreeBeat } from '../lib/beats';
import { redirect } from '../lib/http';
import { getSubscriberById } from '../lib/subscribers';
import { findToken } from '../lib/tokens';
import { path } from '../../src/i18n/routes';

/**
 * GET /api/download?t= — streams the beat from the private R2 bucket.
 * A download token works for 24 hours (so a failed download on a phone can be retried);
 * every download is logged.
 */
export async function download(request: Request, env: Env, channel: 'web' | 'discord' = 'web'): Promise<Response> {
  const raw = new URL(request.url).searchParams.get('t');
  const token = await findToken(env, raw, 'download');
  if (!token || !token.beat_slug) return redirect(env, path('es', 'download'));
  const lang = (await getSubscriberById(env, token.subscriber_id))?.lang ?? 'es';

  const beat = await getFreeBeat(env, token.beat_slug);
  if (!beat) return redirect(env, `${path(lang, 'beats')}?error=beat`);

  const object = await env.BEATS.get(beat.file);
  if (!object) {
    console.error('Missing R2 object', beat.file);
    return redirect(env, path(lang, 'download'));
  }

  await env.DB.prepare('INSERT INTO downloads (subscriber_id, beat_slug, channel) VALUES (?, ?, ?)')
    .bind(token.subscriber_id, beat.slug, channel)
    .run();

  const filename = `${beat.title} (Prod. by Lonare).mp3`;
  return new Response(object.body, {
    headers: {
      'Content-Type': object.httpMetadata?.contentType ?? 'audio/mpeg',
      'Content-Length': String(object.size),
      'Content-Disposition': `attachment; filename="${filename.replace(/[^\x20-\x7e]/g, '_').replace(/"/g, '')}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      'Cache-Control': 'private, no-store',
    },
  });
}
