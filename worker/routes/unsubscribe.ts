import type { Env } from '../env';
import { unsubscribeInBrevo } from '../lib/brevo';
import { redirect } from '../lib/http';
import { getSubscriberById } from '../lib/subscribers';
import { findToken } from '../lib/tokens';
import { path, type Lang } from '../../src/i18n/routes';

/**
 * GET or POST /api/unsubscribe?token= — one-click unsubscribe (also used by the
 * List-Unsubscribe header that email apps show). Download history is kept.
 */
export async function unsubscribe(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const raw = new URL(request.url).searchParams.get('token');
  const token = await findToken(env, raw, 'unsubscribe');
  let lang: Lang = 'es';
  if (token) {
    const sub = await getSubscriberById(env, token.subscriber_id);
    if (sub) {
      lang = sub.lang;
      await env.DB.prepare("UPDATE subscribers SET status = 'unsubscribed', marketing = 0 WHERE id = ?").bind(sub.id).run();
      ctx.waitUntil(unsubscribeInBrevo(env, sub.email));
    }
  }
  return request.method === 'POST' ? new Response(null, { status: 204 }) : redirect(env, path(lang, 'unsubscribed'));
}
