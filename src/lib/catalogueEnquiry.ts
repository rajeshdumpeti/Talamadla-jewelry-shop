import { business, hello, whatsappHref } from '../data/business'
import { offerNote } from '../offer/newYear'
import type { CatalogueItem } from '../data/catalogue'

type EnquiryDesign = Pick<CatalogueItem, 'no' | 'name'>

/** Anchor id of a design card on the page. */
export const createDesignAnchorId = (design: Pick<EnquiryDesign, 'no'>) => `design-${design.no}`


/** "No. 112 - Kumuda Jhumkas". Messages to the shop are always in English. */
export const designLine = (design: EnquiryDesign) => `No. ${design.no} - ${design.name}`

/** Link customers can open and share: https://site/catalogue/112 */
export function createDesignUrl(design: EnquiryDesign) {
  return `${business.siteUrl}catalogue/${design.no}`
}

export function createWhatsAppEnquiryUrl(design: EnquiryDesign) {
  return whatsappHref(`${hello},\n\nI’m interested in this design:\n*${designLine(design)}*\n\nCould you please share the price and availability?\n\nView the design:\n${createDesignUrl(design)}${offerNote()}\n\nThank you!`)
}

export function createListEnquiryMessage(designs: EnquiryDesign[], note?: string, withPhotos = false) {
  const lines = designs.map((d, i) => `${i + 1}. *${designLine(d)}*\n${createDesignUrl(d)}`).join('\n\n')
  const extra = note?.trim() ? `\n\nNote: ${note.trim()}` : ''
  const photos = withPhotos ? '\n\nI am also sharing photos of designs I like.' : ''
  return `${hello},\n\nI’m interested in these designs:\n\n${lines}${extra}${photos}${offerNote()}\n\nCould you please share the price and availability?\n\nThank you!`
}

export const createListEnquiryUrl = (designs: EnquiryDesign[], note?: string) => whatsappHref(createListEnquiryMessage(designs, note))

export function createNumberEnquiryUrl(no: number | string) {
  return whatsappHref(`${hello}, I am looking for design number ${no} on your website but could not find it. Could you please help me?`)
}
