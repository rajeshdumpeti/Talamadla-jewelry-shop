import type { DesignCategory, Occasion } from './catalogue'

/**
 * Picture used for each category (search suggestions, collection cards) and each occasion.
 *
 * Right now most designs share three placeholder photos, so these crops repeat.
 * To use real photos later, drop the files in public/images/categories/ and change
 * only the paths below. No other code needs to change.
 * `position` is a CSS object-position, used to pick the part of the photo to show.
 */
export type PictureRef = { src: string; position?: string }

const base = import.meta.env.BASE_URL
const gold = `${base}images/catalogue/gold-collection.webp`
const silver = `${base}images/catalogue/silver-collection.webp`
const hero = `${base}images/hero/hero-jewellery.webp`

export const categoryImages: Record<DesignCategory, PictureRef> = {
  'Bridal Jewellery': { src: hero, position: '70% center' },
  'Necklace Sets': { src: gold, position: 'center 28%' },
  Earrings: { src: hero, position: '88% 67%' },
  'Bangles & Bracelets': { src: gold, position: '19% 58%' },
  Rings: { src: gold, position: '42% 76%' },
  'Temple Jewellery': { src: gold, position: '61% 40%' },
  'Kids Jewellery': { src: silver, position: '58% 35%' },
  'Silver Collection': { src: silver, position: '63% 58%' },
  'Custom Jewellery Designs': { src: gold, position: 'center 42%' },
}

export const occasionImages: Record<Occasion, PictureRef> = {
  Bridal: { src: hero, position: '70% center' },
  'Daily wear': { src: silver, position: '50% 79%' },
  Gifting: { src: gold, position: '86% 69%' },
  Festival: { src: gold, position: 'center 35%' },
}
