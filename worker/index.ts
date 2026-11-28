import type { Env } from './env';
import { text } from './lib/http';
import { confirm } from './routes/confirm';
import { discordCallback, discordInteractions, discordLogin } from './routes/discord';
import { download } from './routes/download';
import { subscribe } from './routes/subscribe';
import { unsubscribe } from './routes/unsubscribe';

// Only /api/* reaches this Worker (see run_worker_first in wrangler.jsonc).
// Every other path is served straight from ./dist as a static file.
export default {
  async fetch(request, env, ctx): Promise<Response> {
    const { pathname } = new URL(request.url);
    const method = request.method;

    try {
      if (method === 'POST' && pathname === '/api/subscribe') return await subscribe(request, env);
      if (method === 'GET' && pathname === '/api/confirm') return await confirm(request, env, ctx);
      if (method === 'GET' && pathname === '/api/download') return await download(request, env, 'web');
      if (pathname === '/api/unsubscribe' && (method === 'GET' || method === 'POST')) return await unsubscribe(request, env, ctx);
      if (method === 'GET' && pathname === '/api/discord/login') return discordLogin(request, env);
      if (method === 'GET' && pathname === '/api/discord/callback') return await discordCallback(request, env);
      if (method === 'GET' && pathname === '/api/discord/download') return await download(request, env, 'discord');
      if (method === 'POST' && pathname === '/api/discord/interactions') return await discordInteractions(request, env);
    } catch (err) {
      console.error('Unhandled error', pathname, err);
      return text('Error interno', 500);
    }

    if (pathname.startsWith('/api/')) return text('No encontrado', 404);
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
