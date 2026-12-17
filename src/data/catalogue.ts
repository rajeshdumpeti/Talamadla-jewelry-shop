/*
 * DESIGN NUMBERS. Every design has a fixed `no`, starting at 100.
 * Customers quote these numbers on the phone, so they are permanent.
 * Numbers live in src/data/design-numbers.lock.json and are handed out by `npm run catalogue`:
 *  - a photo keeps its number forever,
 *  - a number is never reused, even if a photo is removed (leave a gap),
 *  - a new photo gets the highest number so far plus 1.
 * Do not edit catalogue.manifest.json or the lock file by hand.
 * `npm run build` runs scripts/check-catalogue.mjs, which fails on a missing, duplicate or reused number.
 *
 * To change which photos are shown, edit scripts/catalogue-curation.json and run `npm run catalogue`.
 */
import manifest from './catalogue.manifest.json'
import { categoryCoverOverride } from './categoryImages'

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`

export type DesignCategory = string
export type Category = 'All' | DesignCategory

export type CatalogueItem = {
  id: string
  /** Permanent design number shown to customers ("No. 112"). */
  no: number
  /** Short name used in titles and messages, for example "Bangles". */
  name: string
  category: DesignCategory
  categorySlug: string
  /** Small picture for cards (about 480 px wide). */
  image: string
  /** Bigger picture for the full-screen viewer (about 1200 px). */
  imageLarge: string
  /** Size of the small picture, used to reserve space so the page does not jump. */
  w: number
  h: number
  /** Average colour of the picture, shown while it loads. */
  color: string
  /** A photo showing many pieces on one sheet. It is shown uncropped. */
  sheet: boolean
  alt: string
}

export const categoryList = manifest.categories
export const categories: readonly Category[] = ['All', ...categoryList.map(c => c.en)]

export const catalogue: CatalogueItem[] = manifest.items.map(i => {
  const cat = categoryList[i.c]
  return {
    id: `d${i.no}`,
    no: i.no,
    name: cat.en,
    category: cat.en,
    categorySlug: cat.slug,
    image: assetUrl(`catalogue/${i.no}-t.webp`),
    imageLarge: assetUrl(`catalogue/${i.no}-m.webp`),
    w: i.w,
    h: i.h,
    color: i.col,
    sheet: 's' in i,
    alt: `${cat.en} design No. ${i.no}`,
  }
})

export const byNo = new Map(catalogue.map(i => [i.no, i]))
const pick = (nos: number[]) => nos.map(n => byNo.get(n)).filter((i): i is CatalogueItem => Boolean(i))
/** Placeholder picks, edit them in scripts/catalogue-curation.json. */
export const featuredItems = pick(manifest.featured)
export const newItems = pick(manifest.new)

export const categoryBySlug = (slug: string) => categoryList.find(c => c.slug === slug)
export const slugOf = (category: Category) => categoryList.find(c => c.en === category)?.slug

const hero = assetUrl('images/hero/hero-jewellery.webp')
export const heroImage = hero

/** One cover picture per category: the first design in it that is not a sheet. */
export const collectionCards = categoryList.map(c => {
  const cover = byNo.get(categoryCoverOverride[c.slug]) ?? catalogue.find(i => i.categorySlug === c.slug && !i.sheet) ?? catalogue.find(i => i.categorySlug === c.slug)
  return { title: c.en, slug: c.slug, description: c.blurb, image: cover?.image ?? hero, count: catalogue.filter(i => i.categorySlug === c.slug).length }
})
