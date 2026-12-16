import { useEffect, useMemo, useState } from 'react'
import { Bookmark, BookmarkCheck, Expand, MessageCircle } from 'lucide-react'
import { audiences, catalogue, categories, type Audience, type CatalogueItem, type Category } from '../../data/catalogue'
import { searchDesigns, type CatalogueFilter } from '../../lib/search'
import { NoResults } from '../search/NoResults'
import { recordViewed } from '../../lib/recentlyViewed'
import { findByNo } from '../../lib/designNo'
import { OPEN_DESIGN_EVENT } from '../../lib/nav'
import { NumberLookup } from '../search/NumberLookup'
import { DesignNo } from '../ui/DesignNo'
import { cn } from '../../lib/utils'
import { createDesignAnchorId, createWhatsAppEnquiryUrl } from '../../lib/catalogueEnquiry'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'
import { SectionHead } from '../ui/SectionHead'
import { DesignViewer } from './DesignViewer'

export function Catalogue({ active, filter, onSelect }: { active: Category; filter: CatalogueFilter; onSelect: (c: Category) => void }) {
  const { t, label } = useI18n()
  const list = useEnquiryList()
  const [selected, setSelected] = useState<CatalogueItem | null>(null)
  const [audience, setAudience] = useState<Audience>('All')

  const { query, occasion } = filter
  const items = useMemo(() => {
    const pool = query ? searchDesigns(query).map(r => r.item) : catalogue
    return pool.filter(i => (active === 'All' || i.category === active) && (audience === 'All' || i.audience === audience) && (!occasion || i.occasions.includes(occasion)))
  }, [active, audience, query, occasion])
  const refined = Boolean(query || occasion)
  const categoryAvailable = (c: Category) => c === 'All' || audience === 'All' || catalogue.some(i => i.audience === audience && i.category === c)
  const pickAudience = (a: Audience) => {
    setAudience(a)
    if (a !== 'All' && active !== 'All' && !catalogue.some(i => i.audience === a && i.category === active)) onSelect('All')
  }

  useEffect(() => {
    let t1: number | undefined
    let t2: number | undefined
    const reveal = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      if (!hash.startsWith('design-')) return
      // New links use the design number (#design-112). Old links use the id (#design-kumuda-jhumkas) and still work.
      const key = hash.slice('design-'.length)
      const item = /^\d+$/.test(key) ? findByNo(Number(key)) : catalogue.find(c => c.id === key)
      if (!item) return
      const id = createDesignAnchorId(item)
      setAudience('All')
      onSelect('All')
      t1 = window.setTimeout(() => {
        const card = document.getElementById(id)
        if (!card) return
        card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
        card.classList.add('deep-link-highlight')
        t2 = window.setTimeout(() => card.classList.remove('deep-link-highlight'), 2600)
      }, 60)
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return () => { window.removeEventListener('hashchange', reveal); window.clearTimeout(t1); window.clearTimeout(t2) }
  }, [onSelect])

  // Something else on the page (search, the number box) asked to open a design by number.
  useEffect(() => {
    const on = (e: Event) => {
      const item = findByNo((e as CustomEvent<number>).detail)
      if (item) { setSelected(item); recordViewed(item.id) }
    }
    window.addEventListener(OPEN_DESIGN_EVENT, on)
    return () => window.removeEventListener(OPEN_DESIGN_EVENT, on)
  }, [])

  return (
    <section id="catalogue" className="band bg-velvet-deep" aria-labelledby="catalogue-title">
      <div className="shell">
        <SectionHead id="catalogue-title" title={t('catalogueTitle')} body={t('catalogueBody')} />
        <NumberLookup className="mt-8 max-w-3xl rounded-2xl border border-gold/30 bg-wine/40 p-5" />
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="text-base text-pearl/70">{t('browseFor')}</span>
          <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label={t('browseFor')}>
            {audiences.map(a => <button key={a} className="chip" aria-pressed={audience === a} onClick={() => pickAudience(a)}>{a === 'All' ? t('everyone') : label(a)}</button>)}
          </div>
        </div>
        <div className="scrollbar-none -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label={t('catalogueTitle')}>
          {categories.map(c => <button key={c} role="tab" className="chip" aria-selected={active === c} disabled={!categoryAvailable(c)} onClick={() => onSelect(c)}>{label(c)}</button>)}
        </div>
        {refined && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-gold/40 px-3.5 py-1.5 text-sm text-gold-hi">{query ? `${t('resultsFor')} “${query}”` : `${t('occasionLabel')}: ${label(occasion!)}`}</span>
            <button className="min-h-11 px-1 text-base text-pearl/80 underline underline-offset-4 hover:text-gold-hi" onClick={() => onSelect('All')}>{t('clearFilter')}</button>
          </div>
        )}
        <p className="mt-4 text-base text-pearl/65" aria-live="polite">{t('showing')} {items.length} {items.length === 1 ? t('design') : t('designs')}{audience !== 'All' ? ` ${t('for')} ${label(audience)}` : ''}</p>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-gold/25 p-6 text-center sm:p-10">
            {query ? <NoResults query={query} /> : <p className="text-pearl/70">{t('noResults')}</p>}
            <button className="btn btn-line-gold mt-5" onClick={() => { setAudience('All'); onSelect('All') }}>{t('resetFilters')}</button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
            {items.map(item => {
              const saved = list.has(item.id)
              return (
                <article id={createDesignAnchorId(item)} key={item.id} className="group scroll-mt-28">
                  <div className="relative">
                    <button onClick={() => { setSelected(item); recordViewed(item.id) }} className="arch relative block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-wine ring-1 ring-gold/25 transition group-hover:ring-gold-hi" aria-label={`${t('viewLarge')}: ${t('noLabel')} ${item.no} ${item.name}`}>
                      <img src={item.image} alt={item.alt} loading="lazy" decoding="async" style={{ objectPosition: item.imagePosition }} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-velvet-deep/80 px-3 py-1.5 text-xs opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-within:opacity-100"><Expand size={13} />{t('viewLarge')}</span>
                    </button>
                    <button onClick={() => list.toggle(item.id)} aria-pressed={saved} aria-label={`${saved ? t('savedAria') : t('saveAria')}: ${item.name}`} className={cn('absolute right-2 top-[14%] grid size-11 cursor-pointer place-items-center rounded-full border backdrop-blur transition', saved ? 'border-gold-hi bg-gold-hi text-velvet' : 'border-pearl/40 bg-velvet-deep/60 text-pearl hover:border-gold-hi hover:text-gold-hi')}>
                      {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    </button>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-gold">{label(item.category)} · {label(item.audience)}</p>
                    <div className="mt-1.5 flex items-start justify-between gap-2">
                      <h3 className="min-w-0 text-lg leading-snug [overflow-wrap:anywhere] sm:text-xl">{item.name}</h3>
                      <DesignNo no={item.no} size="sm" className="mt-0.5 flex-none border max-sm:px-2 max-sm:text-sm" />
                    </div>
                    <p className="mt-2 hidden text-base leading-7 text-pearl/70 sm:block">{item.description}</p>
                    <a href={createWhatsAppEnquiryUrl(item)} target="_blank" rel="noopener noreferrer" aria-label={`${t('enquireWa')}: ${t('noLabel')} ${item.no} ${item.name}`} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-gold/45 px-3 text-base font-semibold text-gold-hi transition hover:bg-gold hover:text-velvet"><MessageCircle size={16} className="hidden sm:block" />{t('enquireWa')}</a>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
      <DesignViewer item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
