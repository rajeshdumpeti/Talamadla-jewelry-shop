# Talamadla Venkaiah & Sons — Jewellery Catalogue

A static React catalogue website for Talamadla Venkaiah & Sons, Jewelry Works.

## Update the shop details

Open `src/data/business.ts` and replace `ownerPhone`, `whatsappNumber`, `googleMapsUrl`, and `storeHours`. All Call, WhatsApp and Directions buttons read from this one file.

## Replace jewellery photos

- Hero images go in `public/images/hero/`.
- Catalogue images go in `public/images/catalogue/`.
- Update each item’s `image` path and `alt` text in `src/data/catalogue.ts`.

For best results, use WebP or optimized JPEG images. A 4:5 portrait crop at about 900 × 1125 px works well for catalogue cards; the hero works best as a wide image at least 1600 px wide.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.
