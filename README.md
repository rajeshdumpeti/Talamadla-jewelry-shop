# Talamadla Venkaiah & Sons, Jewelry Works

Catalogue and enquiry website for the shop in Kamareddy. Built with Vite, React, Tailwind and Motion. Hosted on Netlify at https://talamadlavenkaiahandsons.com. Every push to `main` deploys automatically; other branches get preview links.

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

## Deploy (Netlify, free plan)
1. Netlify, then Add new project, then Import from GitHub, and pick this repo. `netlify.toml` already sets the build (`npm run build`, publish `dist`).
2. Project configuration, then Domain management, then Add a domain: `talamadlavenkaiahandsons.com`. Make the bare domain primary so `www` redirects to it.
3. At the domain registrar, add the DNS records Netlify shows (usually an `A` record for the bare domain and a `CNAME` for `www`). HTTPS is issued automatically.
4. From then on, `git push` to `main` is the whole deploy process.

Brand: the logo source is in `brand/`. The header and favicon use a round crop of the crest (`public/logo-mark.png`). Replace it with a higher-resolution file when the original is available.

## Suspending the site (kill switch)

Setting `VITE_SITE_SUSPENDED=true` at build time replaces the whole site with a "This website is temporarily unavailable — contact the administrator" page (`src/Suspended.tsx`). Optionally set `VITE_ADMIN_CONTACT` (an email or phone number) to show a contact button.

- **Try it locally:** `VITE_SITE_SUSPENDED=true npm run dev`, or put the line in `.env.local` (git-ignored) and restart `npm run dev`. Delete the line to go back to normal.
- **On Netlify:** Site configuration → Environment variables → add `VITE_SITE_SUSPENDED` = `true`, then Deploys → Trigger deploy → *Clear cache and deploy site*. To restore, delete the variable (or set it to `false`) and redeploy.
- This is a front-end gate. For a hard block, also use Netlify's own controls (pause/lock the site, or remove the domain).

## New Year offer (1 to 15 January 2027)
Everything is in `src/offer/`. Once approved, the popup and top bar switch on and off by themselves, on India time.
- **Approve it:** set `approved: true` in `src/offer/newYear.ts`. Until then customers never see it. Set it back to `false` to end the offer early.
- **Preview before it starts:** open the site with `?newyear=preview`. Use `?newyear=off` to stop.
- Dates and wording (English and Telugu) are in the same file.
