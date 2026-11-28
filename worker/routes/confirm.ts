import type { Env } from '../env';
import { syncToBrevo } from '../lib/brevo';
import { inHours, now, redirect } from '../lib/http';
import { getSubscriberById } from '../lib/subscribers';
import { findToken, issueToken, markUsed } from '../lib/tokens';
import { path } from '../../src/i18n/routes';

/** GET /api/confirm?token= — confirms the email and sends the person to their download. */
export async function confirm(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const raw = new URL(request.url).searchParams.get('token');
  const token = await findToken(env, raw, 'confirm');
  if (!token) return redirect(env, path('es', 'download'));

  const sub = await getSubscriberById(env, token.subscriber_id);
  if (!sub) return redirect(env, path('es', 'download'));

  if (sub.status !== 'confirmed') {
    await env.DB.prepare("UPDATE subscribers SET status = 'confirmed', confirmed_at = ? WHERE id = ?")
      .bind(now(), sub.id)
      .run();
  }
  await markUsed(env, token.token_hash);

  if (sub.marketing) ctx.waitUntil(syncToBrevo(env, sub.email, sub.genres, sub.lang));

  if (!token.beat_slug) return redirect(env, path(sub.lang, 'beats'));
  const download = await issueToken(env, sub.id, 'download', { beatSlug: token.beat_slug, expiresAt: inHours(24) });
  return redirect(env, `${path(sub.lang, 'download')}?t=${download}`);
}
