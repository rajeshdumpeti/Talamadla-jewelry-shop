import { MessageCircle, Phone } from 'lucide-react'
import { generalWhatsappHref, phoneHref } from '../../data/business'
export function MobileActions() { return <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-gold/25 bg-[#120f0f]/95 p-2 pb-[calc(.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"><a className="mobile-action border-r border-gold/15" href={phoneHref}><Phone size={18} /> Call Now</a><a className="mobile-action" href={generalWhatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a></div> }
