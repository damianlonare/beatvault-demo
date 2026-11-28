import type { Env } from '../env';
import { getBeatIndex, getFreeBeat } from '../lib/beats';
import { getCookie, inHours, json, redirect, text } from '../lib/http';
import { getSubscriberByEmail } from '../lib/subscribers';
import { issueToken } from '../lib/tokens';

const API = 'https://discord.com/api/v10';
const STATE_COOKIE = 'discord_state';

function configured(env: Env): boolean {
  return Boolean(
    env.DISCORD_CLIENT_ID && env.DISCORD_CLIENT_SECRET && env.DISCORD_BOT_TOKEN &&
      env.DISCORD_GUILD_ID && env.DISCORD_VERIFIED_ROLE_ID && env.DISCORD_PUBLIC_KEY,
  );
}

const callbackUrl = (env: Env) => `${env.SITE_URL}/api/discord/callback`;

/** GET /api/discord/login — sends the person to Discord to authorize. */
export function discordLogin(_request: Request, env: Env): Response {
  if (!configured(env)) return text('Discord todavía no está configurado.', 503);
  const state = crypto.randomUUID();
  const url = new URL('https://discord.com/oauth2/authorize');
  url.search = new URLSearchParams({
    client_id: env.DISCORD_CLIENT_ID!,
    response_type: 'code',
    redirect_uri: callbackUrl(env),
    scope: 'identify email guilds.members.read',
    state,
    prompt: 'none',
  }).toString();
  return redirect(env, url.toString(), {
    'Set-Cookie': `${STATE_COOKIE}=${state}; Path=/api/discord; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
  });
}

/**
 * GET /api/discord/callback — links the Discord account to a confirmed subscriber
 * (matched by the Discord account's verified email) and gives the Verificado role.
 */
export async function discordCallback(request: Request, env: Env): Promise<Response> {
  if (!configured(env)) return text('Discord todavía no está configurado.', 503);
  const params = new URL(request.url).searchParams;
  const clearState = { 'Set-Cookie': `${STATE_COOKIE}=; Path=/api/discord; Max-Age=0` };
  const done = (estado: string) => redirect(env, `/comunidad/?estado=${estado}`, clearState);

  const code = params.get('code');
  const state = params.get('state');
  if (!code || !state || state !== getCookie(request, STATE_COOKIE)) return done('error');

  const tokenRes = await fetch(`${API}/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env.DISCORD_CLIENT_ID!,
      client_secret: env.DISCORD_CLIENT_SECRET!,
      grant_type: 'authorization_code',
      code,
      redirect_uri: callbackUrl(env),
    }),
  });
  if (!tokenRes.ok) return done('error');
  const { access_token } = (await tokenRes.json()) as { access_token: string };
  const auth = { Authorization: `Bearer ${access_token}` };

  const userRes = await fetch(`${API}/users/@me`, { headers: auth });
  if (!userRes.ok) return done('error');
  const user = (await userRes.json()) as { id: string; email?: string; verified?: boolean };
  if (!user.email || !user.verified) return done('correo-sin-verificar');

  const memberRes = await fetch(`${API}/users/@me/guilds/${env.DISCORD_GUILD_ID}/member`, { headers: auth });
  if (memberRes.status === 404) return done('unete');
  if (!memberRes.ok) return done('error');

  const sub = await getSubscriberByEmail(env, user.email.toLowerCase());
  if (!sub || sub.status !== 'confirmed') return done('sin-correo');

  // A Discord account links to one subscriber; relinking moves it.
  await env.DB.batch([
    env.DB.prepare('UPDATE subscribers SET discord_id = NULL WHERE discord_id = ? AND id != ?').bind(user.id, sub.id),
    env.DB.prepare('UPDATE subscribers SET discord_id = ? WHERE id = ?').bind(user.id, sub.id),
  ]);

  const roleRes = await fetch(
    `${API}/guilds/${env.DISCORD_GUILD_ID}/members/${user.id}/roles/${env.DISCORD_VERIFIED_ROLE_ID}`,
    { method: 'PUT', headers: { Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`, 'X-Audit-Log-Reason': 'Correo verificado en el sitio' } },
  );
  if (!roleRes.ok) {
    console.error('Role assignment failed', roleRes.status, await roleRes.text());
    return done('error');
  }
  return done('verificado');
}

// ---------- Slash command: /descargar beat:<slug> ----------

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function verifySignature(request: Request, body: string, publicKey: string): Promise<boolean> {
  const signature = request.headers.get('X-Signature-Ed25519');
  const timestamp = request.headers.get('X-Signature-Timestamp');
  if (!signature || !timestamp) return false;
  try {
    const key = await crypto.subtle.importKey('raw', hexToBytes(publicKey), { name: 'Ed25519' }, false, ['verify']);
    return crypto.subtle.verify('Ed25519', key, hexToBytes(signature), new TextEncoder().encode(timestamp + body));
  } catch {
    return false;
  }
}

const reply = (content: string) => json({ type: 4, data: { content, flags: 64 } }); // 64 = only the caller sees it

interface Interaction {
  type: number;
  data?: { name: string; options?: { name: string; value: string }[] };
  member?: { user: { id: string } };
  user?: { id: string };
}

/** POST /api/discord/interactions — Discord's Interactions Endpoint URL. */
export async function discordInteractions(request: Request, env: Env): Promise<Response> {
  if (!configured(env)) return text('Discord todavía no está configurado.', 503);
  const body = await request.text();
  if (!(await verifySignature(request, body, env.DISCORD_PUBLIC_KEY!))) return text('Firma inválida', 401);

  const interaction = JSON.parse(body) as Interaction;
  if (interaction.type === 1) return json({ type: 1 }); // PING

  if (interaction.type !== 2 || interaction.data?.name !== 'descargar') return reply('No conozco ese comando.');

  const discordId = interaction.member?.user.id ?? interaction.user?.id;
  const sub = discordId
    ? await env.DB.prepare("SELECT id FROM subscribers WHERE discord_id = ? AND status = 'confirmed'").bind(discordId).first<{ id: number }>()
    : null;
  if (!sub) return reply(`Primero verifica tu cuenta: ${env.SITE_URL}/comunidad/`);

  const slug = interaction.data.options?.find((o) => o.name === 'beat')?.value?.trim().toLowerCase() ?? '';
  const beat = await getFreeBeat(env, slug);
  if (!beat) {
    const available = Object.entries(await getBeatIndex(env)).filter(([, b]) => b.free).map(([s]) => `\`${s}\``);
    return reply(available.length ? `No encontré ese beat. Disponibles: ${available.join(', ')}` : 'Todavía no hay beats gratis.');
  }

  const t = await issueToken(env, sub.id, 'download', { beatSlug: beat.slug, expiresAt: inHours(24) });
  return reply(`Aquí está **${beat.title}** (válido 24 horas): ${env.SITE_URL}/api/discord/download?t=${t}`);
}
