# Talamadla Venkaiah & Sons, Jewelry Works

Catalogue and enquiry website for the shop in Kamareddy. Built with Vite, React, Tailwind and Motion. Deploys to GitHub Pages on every push to `main`.

## What visitors can do
- Browse designs by collection, category and who it is for, and open a zoomable preview.
- Save designs to an enquiry list and send the whole list to the shop in one WhatsApp message.
- Use the price estimator (weight, rate, making charges, 3% GST) and send the result on WhatsApp.
- Fill in the custom-design form, which opens a ready-to-send WhatsApp message.
- Switch between English and Telugu. The choice is remembered.
- Share a link to any design, for example `#design-his-and-hers-bracelet-pair`.

## Daily tasks for the shop

**Update today's rates.** Edit `public/rates.json`, set `updated` to today's date (like `2026-12-05`) and fill in the per-gram rates. Rates older than 7 days are hidden automatically so old prices are never shown. Commit to `main` and the site updates in about a minute.

**Change shop details.** Edit `src/data/business.ts` (phone, WhatsApp number, hours, address). `whatsappNumber` is digits only with country code, for example `919876543210`. If the shop has a separate WhatsApp line, set it there.

**Add real photos.** The catalogue currently reuses three placeholder photos.
1. Put originals in `images-src/catalogue/` (and `images-src/hero/`).
2. Run `npm run images`. This writes small WebP files to `public/images/`.
3. In `src/data/catalogue.ts`, point each design's `image` at its own file and set a matching `alt`.

## Telugu text
Translations live in `src/i18n.tsx`. They were drafted quickly, so have a Telugu speaker review them.

## Run locally
```bash
npm install
npm run dev
npm run build
```
