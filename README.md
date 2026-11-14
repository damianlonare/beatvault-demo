# BeatVault — Showcase Demo

Clickable showcase of a beats, stems & mixing-services store UI — **demo only, no real transactions**.
Concept and build by [Damian Lonare](https://damianlonare.com).

18 screens across three areas:

| Storefront | Client area | Studio admin |
|---|---|---|
| Home, Beats catalog, Beat details & licenses, Sample packs, Services, Checkout, Order confirmation | Purchases & license vault, Mixing intake, Mixing queue, Custom beat commission, Mix revisions, Final delivery approval (2 versions) | Upload release, Catalog moderation, Studio ops & escrow, Invoices & fiscal vault (CFDI 4.0) |

## What the demo layer adds
- Fixed **DEMO** banner with an "All screens" menu, plus a one-time welcome toast
- Real navigation between pages (Stitch exported every link as `#`)
- Forms never submit, payment fields are read-only, unwired actions show a "Demo only" toast
- Tailwind compiled per page (no Play CDN in production) and fallback artwork for missing images

## Structure
```
public/                 deployable static site (Cloudflare Pages output directory)
design/stitch-export/   original Google Stitch exports (code.html + screen.png + DESIGN.md)
tools/                  build script and the demo banner / toast partials
```

## Rebuild
```bash
cd tools
npm install
npm run build   # regenerates ../public from ../design/stitch-export
```

## Deploy (Cloudflare Workers)
Deployed as the static-assets Worker `beatvault-demo` (custom domain beats-demo.damianlonare.com).
`wrangler.jsonc` tells Cloudflare to publish only `public/`, so builds from Git use the same files
as a manual upload. Build command: *(empty)* · Deploy command: `npx wrangler deploy`.
