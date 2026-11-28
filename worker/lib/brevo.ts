import type { Env } from '../env';

// Brevo runs the welcome series and newsletters. Only subscribers who ticked
// the marketing checkbox are synced. Without BREVO_API_KEY this is a no-op.

export async function syncToBrevo(env: Env, email: string, genres: string, lang: string): Promise<void> {
  if (!env.BREVO_API_KEY || !env.BREVO_LIST_ID) return;
  const res = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      email,
      listIds: [Number(env.BREVO_LIST_ID)],
      updateEnabled: true,
      emailBlacklisted: false,
      attributes: { GENEROS: genres, IDIOMA: lang },
    }),
  });
  if (!res.ok && res.status !== 204) console.error('Brevo sync failed', res.status, await res.text());
}

export async function unsubscribeInBrevo(env: Env, email: string): Promise<void> {
  if (!env.BREVO_API_KEY) return;
  const res = await fetch(`https://api.brevo.com/v3/contacts/${encodeURIComponent(email)}?identifierType=email_id`, {
    method: 'PUT',
    headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ emailBlacklisted: true }),
  });
  if (!res.ok && res.status !== 404) console.error('Brevo unsubscribe failed', res.status, await res.text());
}
