import { business } from '../data/business'
import type { CatalogueItem } from '../data/catalogue'

type EnquiryDesign = Pick<CatalogueItem, 'id' | 'name'>

export function createDesignAnchorId(design: Pick<EnquiryDesign, 'id'>) {
  return `design-${design.id}`
}

export function createDesignUrl(design: EnquiryDesign, pageUrl?: string) {
  const currentPage = pageUrl ?? (typeof window !== 'undefined' ? window.location.href : 'http://localhost:5173/')
  const designUrl = new URL(currentPage)
  designUrl.hash = createDesignAnchorId(design)
  return designUrl.toString()
}

export function createWhatsAppEnquiryMessage(design: EnquiryDesign, pageUrl?: string) {
  return `Hello ${business.whatsappGreetingName},\n\nI’m interested in this design:\n*${design.name}*\n\nCould you please share the price and availability?\n\nView the design:\n${createDesignUrl(design, pageUrl)}\n\nThank you!`
}

export function createWhatsAppEnquiryUrl(design: EnquiryDesign, pageUrl?: string) {
  const message = createWhatsAppEnquiryMessage(design, pageUrl)
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}
