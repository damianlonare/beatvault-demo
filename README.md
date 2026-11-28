# Prod By Lonare — beat store (stage 1)

Free beats in exchange for a confirmed email, plus a Discord vault and a WhatsApp alerts channel.
Bilingual: Spanish at the site root, English under `/en/`.
Built with Astro (static pages) and one Cloudflare Worker (`/api/*`), D1 for data and R2 for the beat files.

> The old clickable BeatVault showcase lives on the **`demo`** branch and stays deployed as the separate
> `beatvault-demo` Worker (beats-demo.damianlonare.com). This branch deploys a new Worker, `prodbylonare-store`.

## How the funnel works

1. A fan opens a beat page and submits the form: email, license + privacy checkbox, optional "send me news" checkbox, Turnstile.
2. `POST /api/subscribe` emails a confirmation link (or, for already-confirmed emails, the download link).
3. `GET /api/confirm` confirms the email, syncs it to Brevo **only if** the news checkbox was ticked, and opens `/descarga`.
4. `GET /api/download` streams the MP3 from the private R2 bucket. Links last 24 hours; every download is logged.
5. On `/comunidad`, "Verificar con Discord" matches the Discord account's verified email to a confirmed subscriber
   and gives the **Verificado** role. In Discord, `/descargar beat:<slug>` replies with a private 24-hour link.

## Structure

```
src/
  i18n/routes.ts              page paths in both languages (shared with the Worker)
  i18n/ui.ts                  every interface string, Spanish and English
  layouts/Base.astro          header, footer, SEO, hreflang, ES/EN switcher
  components/                 BeatCard, AudioPreview, EmailGate, CommunityCTA, LicenseNotice
  views/                      one view per page, rendered in either language
  content/beats/*.md          one file per beat (schema in src/content.config.ts)
  pages/                      Spanish routes (/beats/, /servicios/, /comunidad/, ...)
  pages/en/                   English routes (/en/beats/, /en/services/, /en/community/, ...)
  pages/beats-index.json.ts   builds dist/beats-index.json, which the Worker reads
  site.config.ts              Discord invite, WhatsApp link, Turnstile site key, contact email
  styles/global.css           Tailwind 4 + Studio Obsidian tokens
worker/
  index.ts                    /api router
  routes/                     subscribe, confirm, download, unsubscribe, discord
  lib/                        tokens (hashed), email (Resend), brevo, turnstile, beats, subscribers
migrations/                   D1 tables: subscribers (with language), tokens, downloads
scripts/register-discord-command.mjs
design/stitch-export/         original Google Stitch designs, reference only
```

## Languages

- Text lives in `src/i18n/ui.ts` (both languages share one shape, so a missing translation is a type error).
  The free license and privacy notice are written out in `src/views/FreeLicense.astro` and `src/views/Privacy.astro`.
- The form sends the page's language; the subscriber's language then drives their emails, redirects and the Brevo `IDIOMA` attribute.
- Discord bot replies follow each user's Discord language.
- To add a page: add its paths to `src/i18n/routes.ts`, a view in `src/views/`, and a thin page file in both `src/pages/` and `src/pages/en/`.

## Add a beat

1. Upload the untagged MP3 to the private bucket:
   `npx wrangler r2 object put prodbylonare-beats/beats/<slug>.mp3 --file ./<slug>.mp3 --content-type audio/mpeg --remote`
2. Put the tagged preview somewhere public (a public R2 bucket or custom domain) and the cover in `public/covers/`.
3. Copy `src/content/beats/ejemplo-trap.md` to `src/content/beats/<slug>.md`, fill it in, and remove `draft: true`.
4. Commit and deploy. The three `ejemplo-*` beats are drafts: they show in `npm run dev` only.

## Commands

```bash
npm install
npm run dev               # pages only, http://localhost:4321
npm run preview           # build + full site with the Worker, D1 and R2 running locally (http://localhost:8787)
npm run check             # type-check pages and Worker
npm run db:migrate:local  # create the tables in the local D1
npm run deploy            # build + deploy to Cloudflare
```

First-time Cloudflare, Resend, Brevo and Discord setup: see [SETUP.md](SETUP.md).
