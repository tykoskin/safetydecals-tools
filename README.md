# SafetyDecals.com storefront

Production-style online ordering, live pricing, instant quote, and ANSI Z535 design studio for **SafetyDecals.com** (Tye's Incorporated, Ludington, MI).

This Next.js App Router app is the public storefront. It runs entirely in the browser: catalog, configurator, canvas studio, cart, and demo checkout. No payment is collected.

## Shopify Uploader (preserved)

Nick's existing Shopify Uploader was **not deleted or overwritten**.

| Location | Purpose |
| --- | --- |
| [`index.html`](./index.html) | Original Shopify Uploader, unchanged at the repository root |
| [`public/shopify-uploader.html`](./public/shopify-uploader.html) | Same file, served by the storefront at `/shopify-uploader.html` |

Open the uploader from the storefront footer or visit `/shopify-uploader.html` after `npm run dev`.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Storefront routes

- `/` — hero, catalog, studio promo, corporate portals
- `/shop` — filterable product catalog
- `/configure/[slug]` — live-pricing configurator and quick order
- `/studio` — 3-step ANSI / custom design studio
- `/portals` — private corporate portal preview
- `/shopify-uploader.html` — original Shopify product form

## Contact

1200 Conrad Industrial Drive, Ludington, MI 49431  
888-219-6301 · sales@safetydecals.com · [www.safetydecals.com](https://www.safetydecals.com)
