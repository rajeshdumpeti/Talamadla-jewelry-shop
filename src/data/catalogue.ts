/*
 * DESIGN NUMBERS: every design has a fixed `no`, starting at 100.
 * Customers quote these numbers on the phone, so they are permanent:
 *  - never derive a number from the array position or re-order to renumber,
 *  - never reuse a number, even if a design is removed (leave a gap),
 *  - a new design gets the highest existing number plus 1.
 * `npm run build` runs scripts/check-catalogue.mjs, which fails on a missing,
 * duplicate or non-integer number.
 */
import { categoryImages } from './categoryImages'

export const categories = ['All', 'Bridal Jewellery', 'Necklace Sets', 'Earrings', 'Bangles & Bracelets', 'Rings', 'Temple Jewellery', 'Kids Jewellery', 'Silver Collection', 'Custom Jewellery Designs'] as const
export type Category = (typeof categories)[number]
export const occasions = ['Bridal', 'Daily wear', 'Gifting', 'Festival'] as const
export type Occasion = (typeof occasions)[number]
export type DesignCategory = Exclude<Category, 'All'>
export const audiences = ['All', 'Women', 'Men', 'Kids', 'Pair'] as const
export type Audience = (typeof audiences)[number]
export type DesignAudience = Exclude<Audience, 'All'>

export type CatalogueItem = {
  id: string
  /** Permanent design number shown to customers ("No. 112"). See the note at the top of this file. */
  no: number
  name: string
  category: DesignCategory
  audience: DesignAudience
  image: string
  alt: string
  description: string
  imagePosition?: string
  /** Occasions this design suits. Placeholder choices: the shop owner should review. */
  occasions: Occasion[]
  /** Shown in 'Featured designs' on the home page. Placeholder picks, owner to review. */
  featured?: boolean
  /** Shown in 'New arrivals' on the home page. Placeholder picks, owner to confirm what is actually new. */
  isNew?: boolean
}

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`
const gold = assetUrl('images/catalogue/gold-collection.webp')
const silver = assetUrl('images/catalogue/silver-collection.webp')
const hero = assetUrl('images/hero/hero-jewellery.webp')
export const heroImage = hero

export const catalogue: CatalogueItem[] = [
  { id: 'rajamouli-bridal-haaram', no: 100, name: 'Rajamouli Bridal Haaram', category: 'Bridal Jewellery', audience: 'Women', image: hero, alt: 'Ornate gold bridal necklace and jhumka earrings', description: 'A grand, layered look for milestone celebrations.', imagePosition: '70% center', occasions: ['Bridal', 'Festival'], featured: true },
  { id: 'padma-bridal-ensemble', no: 101, name: 'Padma Bridal Ensemble', category: 'Bridal Jewellery', audience: 'Women', image: gold, alt: 'Temple-inspired bridal gold jewellery set', description: 'Temple motifs with rich traditional detailing.', imagePosition: 'center 35%', occasions: ['Bridal'], featured: true },
  { id: 'lakshmi-heritage-set', no: 102, name: 'Lakshmi Heritage Set', category: 'Necklace Sets', audience: 'Women', image: gold, alt: 'Gold necklace set with Lakshmi pendant', description: 'An elegant necklace set shaped by heritage artistry.', imagePosition: 'center 28%', occasions: ['Festival', 'Gifting'] },
  { id: 'manga-mala', no: 103, name: 'Manga Mala', category: 'Necklace Sets', audience: 'Women', image: hero, alt: 'Detailed mango motif gold necklace', description: 'A graceful silhouette with repeating traditional motifs.', imagePosition: '68% 40%', occasions: ['Festival'] },
  { id: 'kumuda-jhumkas', no: 104, name: 'Kumuda Jhumkas', category: 'Earrings', audience: 'Women', image: hero, alt: 'Pair of intricate gold jhumka earrings', description: 'Statement jhumkas with delicate pearl drops.', imagePosition: '88% 67%', occasions: ['Festival', 'Gifting'], featured: true, isNew: true },
  { id: 'pushpa-drops', no: 105, name: 'Pushpa Drops', category: 'Earrings', audience: 'Women', image: gold, alt: 'Gold floral drop earrings with coloured stones', description: 'Floral details designed for festive dressing.', imagePosition: '86% 69%', occasions: ['Festival', 'Daily wear'], isNew: true },
  { id: 'vamika-gold-bangles', no: 106, name: 'Vamika Gold Bangles', category: 'Bangles & Bracelets', audience: 'Women', image: gold, alt: 'Pair of carved traditional gold bangles', description: 'Textured gold bangles with sculpted detailing.', imagePosition: '19% 58%', occasions: ['Festival', 'Gifting'] },
  { id: 'rani-kada-pair', no: 107, name: 'Rani Kada Pair', category: 'Bangles & Bracelets', audience: 'Women', image: gold, alt: 'Antique gold kada bangles with coloured stones', description: 'Bold kada forms for a confident traditional look.', imagePosition: '18% 62%', occasions: ['Bridal', 'Festival'] },
  { id: 'swarna-bloom-ring', no: 108, name: 'Swarna Bloom Ring', category: 'Rings', audience: 'Women', image: gold, alt: 'Large floral gold statement ring', description: 'A sculptural floral ring with an antique finish.', imagePosition: '42% 76%', occasions: ['Gifting'] },
  { id: 'ratna-cocktail-ring', no: 109, name: 'Ratna Cocktail Ring', category: 'Rings', audience: 'Women', image: gold, alt: 'Ornate gold ring inspired by Indian floral motifs', description: 'A distinctive centrepiece for special occasions.', imagePosition: '41% 77%', occasions: ['Festival', 'Gifting'], isNew: true },
  { id: 'devi-temple-haaram', no: 110, name: 'Devi Temple Haaram', category: 'Temple Jewellery', audience: 'Women', image: gold, alt: 'Temple gold necklace with deity pendant', description: 'Intricate temple iconography in a regal composition.', imagePosition: '61% 40%', occasions: ['Bridal', 'Festival'], featured: true },
  { id: 'gaja-lakshmi-pendant', no: 111, name: 'Gaja Lakshmi Pendant', category: 'Temple Jewellery', audience: 'Women', image: hero, alt: 'Traditional temple pendant in antique gold', description: 'A heritage pendant with deeply worked details.', imagePosition: '66% 59%', occasions: ['Gifting', 'Festival'] },
  { id: 'little-star-bracelet', no: 112, name: 'Little Star Bracelet', category: 'Kids Jewellery', audience: 'Kids', image: silver, alt: 'Delicate silver bracelet suitable for children', description: 'A light, playful bracelet for little celebrations.', imagePosition: '58% 35%', occasions: ['Gifting', 'Daily wear'], isNew: true },
  { id: 'tiny-blossom-bangles', no: 113, name: 'Tiny Blossom Bangles', category: 'Kids Jewellery', audience: 'Kids', image: silver, alt: 'Small detailed silver bangles', description: 'Charming bangles with a softly detailed finish.', imagePosition: '23% 55%', occasions: ['Gifting', 'Daily wear'] },
  { id: 'noor-silver-anklets', no: 114, name: 'Noor Silver Anklets', category: 'Silver Collection', audience: 'Women', image: silver, alt: 'Pair of ornate handcrafted silver anklets', description: 'Traditional anklets with rhythmic drop detailing.', imagePosition: '50% 79%', occasions: ['Daily wear', 'Gifting'] },
  { id: 'chandrika-silver-set', no: 115, name: 'Chandrika Silver Set', category: 'Silver Collection', audience: 'Women', image: silver, alt: 'Oxidised silver earrings and bangles', description: 'Polished and oxidised textures in one refined set.', imagePosition: '63% 58%', occasions: ['Daily wear', 'Gifting'], featured: true, isNew: true },
  { id: 'heirloom-motif-concept', no: 116, name: 'Heirloom Motif Concept', category: 'Custom Jewellery Designs', audience: 'Women', image: hero, alt: 'Customisable ornate gold jewellery concept', description: 'A starting point for a design inspired by your reference.', imagePosition: '73% 50%', occasions: ['Bridal'] },
  { id: 'signature-temple-concept', no: 117, name: 'Signature Temple Concept', category: 'Custom Jewellery Designs', audience: 'Women', image: gold, alt: 'Custom temple jewellery design inspiration', description: 'Discuss motifs, proportions and finish with our team.', imagePosition: 'center 42%', occasions: ['Bridal', 'Festival'] },
  { id: 'classic-mens-kada', no: 118, name: 'Classic Men’s Kada', category: 'Bangles & Bracelets', audience: 'Men', image: gold, alt: 'Traditional gold kada design for men', description: 'A confident, clean-lined kada design.', imagePosition: '17% 58%', occasions: ['Daily wear', 'Gifting'] },
  { id: 'heritage-signet-ring', no: 119, name: 'Heritage Signet Ring', category: 'Rings', audience: 'Men', image: gold, alt: 'Heritage-inspired gold signet ring for men', description: 'A substantial ring with traditional character.', imagePosition: '42% 76%', occasions: ['Gifting', 'Daily wear'] },
  { id: 'together-gold-bands', no: 120, name: 'Together Gold Bands', category: 'Rings', audience: 'Pair', image: gold, alt: 'Coordinated gold ring design for a couple', description: 'Coordinated bands for shared celebrations.', imagePosition: '42% 76%', occasions: ['Bridal', 'Gifting'], isNew: true },
  { id: 'his-and-hers-bracelet-pair', no: 121, name: 'His & Hers Bracelet Pair', category: 'Bangles & Bracelets', audience: 'Pair', image: gold, alt: 'Coordinated gold bracelet designs for a couple', description: 'Complementary bracelet ideas designed as a pair.', imagePosition: '18% 60%', occasions: ['Gifting'], featured: true },
]

export const collectionBlurbs: Record<string, string> = {
  'Bridal Jewellery': 'Statement pieces for treasured celebrations.',
  'Necklace Sets': 'Complete sets with an elegant traditional rhythm.',
  Earrings: 'From delicate drops to expressive jhumkas.',
  'Bangles & Bracelets': 'Beautiful forms for every festive stack.',
  Rings: 'Small details made to hold attention.',
  'Temple Jewellery': 'Sacred motifs shaped in a heritage style.',
  'Kids Jewellery': 'Delightful details for younger family members.',
  'Silver Collection': 'Classic silver with polished and oxidised finishes.',
  'Custom Jewellery Designs': 'Share a reference and begin a personal conversation.',
}

export const collectionCards = categories.slice(1).map(title => ({
  title: title as DesignCategory,
  description: collectionBlurbs[title],
  image: categoryImages[title as DesignCategory].src,
  position: categoryImages[title as DesignCategory].position,
}))
