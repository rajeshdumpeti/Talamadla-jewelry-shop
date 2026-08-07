import { useEffect, useMemo, useState } from 'react'
import { Expand, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { audiences, catalogue, categories, type Audience, type CatalogueItem, type Category } from '../../data/catalogue'
import { cn } from '../../lib/utils'
import { createDesignAnchorId, createWhatsAppEnquiryUrl } from '../../lib/catalogueEnquiry'
import { SectionHeading } from '../ui/SectionHeading'
import { DesignViewer } from './DesignViewer'

export function Catalogue({ active, onSelect }: { active: Category; onSelect: (category: Category) => void }) {
  const reduced = useReducedMotion()
  const [selectedItem, setSelectedItem] = useState<CatalogueItem | null>(null)
  const [audience, setAudience] = useState<Audience>('All')
  const items = useMemo(() => catalogue.filter(item => (active === 'All' || item.category === active) && (audience === 'All' || item.audience === audience)), [active, audience])

  const selectAudience = (nextAudience: Audience) => {
    setAudience(nextAudience)
    if (nextAudience !== 'All' && active !== 'All' && !catalogue.some(item => item.audience === nextAudience && item.category === active)) onSelect('All')
  }

  const categoryAvailable = (category: Category) => category === 'All' || audience === 'All' || catalogue.some(item => item.audience === audience && item.category === category)

  useEffect(() => {
    let scrollTimer: number | undefined
    let highlightTimer: number | undefined

    const revealLinkedDesign = () => {
      const anchorId = decodeURIComponent(window.location.hash.slice(1))
      if (!anchorId.startsWith('design-')) return

      setAudience('All')
      onSelect('All')
      scrollTimer = window.setTimeout(() => {
        const card = document.getElementById(anchorId)
        if (!card) return
        card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
        card.classList.add('design-deep-link-highlight')
        highlightTimer = window.setTimeout(() => card.classList.remove('design-deep-link-highlight'), 2800)
      }, 0)
    }

    revealLinkedDesign()
    window.addEventListener('hashchange', revealLinkedDesign)
    return () => {
      window.removeEventListener('hashchange', revealLinkedDesign)
      if (scrollTimer) window.clearTimeout(scrollTimer)
      if (highlightTimer) window.clearTimeout(highlightTimer)
    }
  }, [onSelect, reduced])

  return <>
    <section id="catalogue" className="section-pad bg-[#0f0c0c]">
      <div className="page-shell">
        <SectionHeading eyebrow="The design room" title="Jewellery Catalogue" body="Browse our design inspirations, open a closer view, then enquire directly for current price and availability." />
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-gold/15 bg-white/[.04] p-3 sm:flex sm:items-center sm:gap-4 sm:rounded-full sm:p-2">
          <p className="shrink-0 px-3 pb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-gold/70 sm:pb-0">Browse for</p>
          <div className="scrollbar-none flex gap-1 overflow-x-auto" role="group" aria-label="Browse designs by wearer">
            {audiences.map(option => <button key={option} aria-pressed={audience === option} onClick={() => selectAudience(option)} className={cn('focus-ring min-h-10 shrink-0 rounded-full px-4 text-xs font-medium transition', audience === option ? 'bg-[#f8f0e2] text-[#26191d] shadow-sm' : 'text-ivory/55 hover:bg-white/[.07] hover:text-ivory')}>{option === 'All' ? 'Everyone' : option}</button>)}
          </div>
        </div>
        <div className="scrollbar-none -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist" aria-label="Catalogue categories">
          {categories.map(category => {
            const available = categoryAvailable(category)
            return <button key={category} role="tab" aria-selected={active === category} disabled={!available} onClick={() => onSelect(category)} className={cn('focus-ring shrink-0 rounded-full border px-4 py-2.5 text-xs transition', active === category ? 'border-gold bg-gold text-ink' : 'border-gold/20 text-ivory/60 hover:border-gold/50 hover:text-ivory', !available && 'opacity-25')}>{category}</button>
          })}
        </div>
        <p className="mt-1 text-center text-[10px] uppercase tracking-[.18em] text-ivory/35">Showing {items.length} {items.length === 1 ? 'design' : 'designs'}{audience !== 'All' ? ` for ${audience}` : ''}</p>
        <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, index) => <motion.article id={createDesignAnchorId(item)} layout key={item.id} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} transition={{ delay: Math.min(index, 7) * .045 }} viewport={{ once: true, amount: .12 }} className="group overflow-hidden rounded-xl border border-gold/12 bg-panel">
            <button onClick={() => setSelectedItem(item)} className="relative block aspect-[4/5] w-full overflow-hidden bg-wine/20 text-left" aria-label={`Open larger view of ${item.name}`}>
              <img src={item.image} alt={item.alt} loading="lazy" style={{ objectPosition: item.imagePosition }} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]" />
              <span className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#171013]/75 px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[.14em] text-white opacity-0 shadow-lg backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:inset-x-auto sm:bottom-4 sm:right-4"><Expand size={14} /> View design</span>
            </button>
            <div className="p-3.5 sm:p-5">
              <p className="text-[9px] uppercase tracking-[.2em] text-gold/70 sm:text-[10px]">{item.category} <span className="px-1 text-ivory/20">•</span> {item.audience}</p>
              <h3 className="mt-2 font-serif text-lg leading-tight text-ivory sm:text-xl">{item.name}</h3>
              <p className="mt-2 hidden text-sm leading-6 text-ivory/50 sm:block">{item.description}</p>
              <a href={createWhatsAppEnquiryUrl(item)} aria-label={`Enquire about ${item.name} on WhatsApp`} target="_blank" rel="noopener noreferrer" className="focus-ring mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-gold/30 px-2 text-[10px] font-semibold uppercase tracking-[.1em] text-gold transition hover:bg-gold hover:text-ink sm:text-xs"><MessageCircle size={15} /> <span className="hidden min-[360px]:inline">Enquire on </span>WhatsApp</a>
            </div>
          </motion.article>)}
        </motion.div>
      </div>
    </section>
    <DesignViewer item={selectedItem} onClose={() => setSelectedItem(null)} />
  </>
}
