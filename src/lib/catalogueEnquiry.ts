import { business, hello, whatsappHref } from '../data/business'
import type { CatalogueItem } from '../data/catalogue'

type EnquiryDesign = Pick<CatalogueItem, 'id' | 'name'>

export const createDesignAnchorId = (design: Pick<EnquiryDesign, 'id'>) => `design-${design.id}`

export function createDesignUrl(design: EnquiryDesign) {
  return `${business.siteUrl}#${createDesignAnchorId(design)}`
}

export function createWhatsAppEnquiryUrl(design: EnquiryDesign) {
  return whatsappHref(`${hello},\n\nI’m interested in this design:\n*${design.name}*\n\nCould you please share the price and availability?\n\nView the design:\n${createDesignUrl(design)}\n\nThank you!`)
}

export function createListEnquiryUrl(designs: EnquiryDesign[], note?: string) {
  const lines = designs.map((d, i) => `${i + 1}. *${d.name}*\n${createDesignUrl(d)}`).join('\n\n')
  const extra = note?.trim() ? `\n\nNote: ${note.trim()}` : ''
  return whatsappHref(`${hello},\n\nI’m interested in these designs:\n\n${lines}${extra}\n\nCould you please share the price and availability?\n\nThank you!`)
}
