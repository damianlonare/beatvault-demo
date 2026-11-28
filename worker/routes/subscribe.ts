import type { Env } from '../env';
import { getFreeBeat } from '../lib/beats';
import { sendConfirmEmail, sendDownloadEmail } from '../lib/email';
import { inHours, now, redirect } from '../lib/http';
import { addGenre, getSubscriberByEmail, normalizeEmail } from '../lib/subscribers';
import { issueToken } from '../lib/tokens';
import { verifyTurnstile } from '../lib/turnstile';
import { isLang, path } from '../../src/i18n/routes';

const SOURCES = new Set(['web', 'discord', 'whatsapp']);

/**
 * POST /api/subscribe (HTML form post).
 * Always answers with a redirect, in the form's language: the confirm page on success,
 * back to the beat page with ?error= otherwise.
 * New or unconfirmed emails get a confirmation link; confirmed ones get the download link directly
 * (still by email, so nobody can download with someone else's address).
 */
export async function subscribe(request: Request, env: Env): Promise<Response> {
  const form = await request.formData().catch(() => null);
  if (!form) return redirect(env, `${path('es', 'beats')}?error=server`);

  const langRaw = form.get('lang');
  const lang = isLang(langRaw) ? langRaw : 'es';
  const slug = String(form.get('beat') ?? '');
  const back = (code: string) => redirect(env, `${path(lang, 'beat', slug)}?error=${code}#descargar`);

  const beat = await getFreeBeat(env, slug);
  if (!beat) return redirect(env, `${path(lang, 'beats')}?error=beat`);

  const email = normalizeEmail(form.get('email'));
  if (!email) return back('email');
  if (form.get('terms') !== 'on') return back('terms');

  const ip = request.headers.get('CF-Connecting-IP');
  if (!(await verifyTurnstile(env, form.get('cf-turnstile-response') as string | null, ip))) return back('captcha');

  const marketing = form.get('marketing') === 'on';
  const sourceRaw = String(form.get('source') ?? 'web');
  const source = SOURCES.has(sourceRaw) ? sourceRaw : 'web';
  const ts = now();

  let sub = await getSubscriberByEmail(env, email);
  if (!sub) {
    sub = await env.DB.prepare(
      `INSERT INTO subscribers (email, marketing, consent_at, terms_at, source, genres, lang)
       VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *`,
    )
      .bind(email, marketing ? 1 : 0, marketing ? ts : null, ts, source, beat.genre, lang)
      .first();
  } else {
    // Ticking the box again re-subscribes; leaving it unticked never removes an earlier consent.
    const status = sub.status === 'unsubscribed' && marketing ? 'pending' : sub.status;
    sub = await env.DB.prepare(
      `UPDATE subscribers SET marketing = MAX(marketing, ?), consent_at = COALESCE(?, consent_at),
         terms_at = ?, genres = ?, status = ?, lang = ? WHERE id = ? RETURNING *`,
    )
      .bind(marketing ? 1 : 0, marketing ? ts : null, ts, addGenre(sub.genres, beat.genre), status, lang, sub.id)
      .first();
  }
  if (!sub) return back('server');

  const unsubscribe = await issueToken(env, sub.id, 'unsubscribe');
  const unsubscribeUrl = `${env.SITE_URL}/api/unsubscribe?token=${unsubscribe}`;

  try {
    if (sub.status === 'confirmed') {
      const t = await issueToken(env, sub.id, 'download', { beatSlug: beat.slug, expiresAt: inHours(24) });
      await sendDownloadEmail(env, lang, email, beat.title, `${env.SITE_URL}${path(lang, 'download')}?t=${t}`, unsubscribeUrl);
    } else {
      const t = await issueToken(env, sub.id, 'confirm', { beatSlug: beat.slug, expiresAt: inHours(24) });
      await sendConfirmEmail(env, lang, email, beat.title, `${env.SITE_URL}/api/confirm?token=${t}`, unsubscribeUrl);
    }
  } catch (err) {
    console.error('Email send failed', err);
    return back('server');
  }

  return redirect(env, path(lang, 'confirm'));
}
