# First-time setup

Do these once, in order. Steps 1–4 are enough to launch the email gate; Discord (step 6) can come later —
until its variables are filled in, `/api/discord/*` simply answers "not configured yet".

## 1. Cloudflare resources

```bash
npx wrangler login
npx wrangler d1 create beatvault                 # copy the database_id into wrangler.jsonc
npx wrangler r2 bucket create prodbylonare-beats # keep this bucket PRIVATE (no public access)
npm run db:migrate                               # creates the tables in the remote D1 (runs every file in migrations/)
```

In the Cloudflare dashboard, add the custom domain **beats.damianlonare.com** to the `prodbylonare-store` Worker
after the first deploy (or change `SITE_URL` in `wrangler.jsonc` and `site` in `astro.config.mjs` if you pick another domain).

## 2. Turnstile (bot protection on the form)

Dashboard → Turnstile → Add widget for your domain.
- Put the **site key** in `src/site.config.ts` (`turnstileSiteKey`).
- `npx wrangler secret put TURNSTILE_SECRET` with the **secret key**.

## 3. Resend (confirmation and download emails)

1. Add the domain `damianlonare.com` in Resend and create the SPF/DKIM DNS records it shows you.
2. `npx wrangler secret put RESEND_API_KEY`
3. Check `EMAIL_FROM` and `CONTACT_ADDRESS` in `wrangler.jsonc`.

## 4. Before launch

- [ ] Fill every `[bracketed]` value in `src/views/Privacy.astro` (Spanish and English) and have the text reviewed.
- [ ] Set `contactEmail`, `discordInvite` and `whatsappChannel` in `src/site.config.ts`.
- [ ] Add your first real beats (see README) and remove `draft: true`.
- [ ] `npm run deploy`, then test the whole flow with your own email on phone and desktop.
- [ ] Add the store to damianlonare.com/links.

## 5. Brevo (welcome series and newsletters)

1. Create a contact list (e.g. "Beats gratis") and two text contact attributes: **GENEROS** and **IDIOMA** (`es` or `en`).
2. Set `BREVO_LIST_ID` in `wrangler.jsonc` and `npx wrangler secret put BREVO_API_KEY`.
3. In Automations, start the 5-email welcome series when a contact is added to that list, with a condition on **IDIOMA** so Spanish and English contacts get their own version.

Only people who ticked "Envíame beats nuevos y ofertas" are sent to Brevo.

## 6. Discord

1. Discord Developer Portal → New Application. Under **Bot**, create the bot and copy its token.
2. **OAuth2** → add the redirect `https://beats.damianlonare.com/api/discord/callback` (one URL serves both languages).
3. Invite the bot to your server with the **Manage Roles** permission, and drag its role **above** the Verificado role.
4. Fill `DISCORD_CLIENT_ID`, `DISCORD_GUILD_ID`, `DISCORD_VERIFIED_ROLE_ID`, `DISCORD_PUBLIC_KEY` in `wrangler.jsonc`, then:
   `npx wrangler secret put DISCORD_CLIENT_SECRET` and `npx wrangler secret put DISCORD_BOT_TOKEN`.
5. Deploy, then set **Interactions Endpoint URL** to `https://beats.damianlonare.com/api/discord/interactions`.
6. Register the command: `DISCORD_APP_ID=... DISCORD_GUILD_ID=... DISCORD_BOT_TOKEN=... node scripts/register-discord-command.mjs`
7. Make `#stems-y-kits` visible only to the Verificado role.

## Local development with the API

Create `.dev.vars` (git-ignored):

```
SITE_URL=http://localhost:8787
RESEND_API_KEY=re_...
TURNSTILE_SECRET=1x0000000000000000000000000000000AA
```

The Turnstile values above are Cloudflare's test keys (always pass). Then `npm run db:migrate:local` and `npm run preview`.
