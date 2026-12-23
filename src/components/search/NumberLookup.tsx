import { useEffect, useId, useMemo, useState, type FormEvent } from 'react'
import { ChevronRight, MessageCircle, Search } from 'lucide-react'
import { catalogue, collectionCards, slugOf, type DesignCategory } from '../../data/catalogue'
import { useI18n } from '../../i18n'
import { createNumberEnquiryUrl } from '../../lib/catalogueEnquiry'
import { findByNo, parseDesignNumber } from '../../lib/designNo'
import { openDesign, prefersReducedMotion } from '../../lib/nav'
import { catalogueUrl, navigate } from '../../lib/router'
import { addRecent, searchDesigns, searchTopics } from '../../lib/search'
import { NoResults } from './NoResults'

/** Moves down to the designs, so the visitor sees what the search found. */
const showResults = () => requestAnimationFrame(() => requestAnimationFrame(() =>
  document.getElementById('catalogue-results')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })))

/** Search box on the catalogue page. A number opens that design; a name ("haram", "గాజులు") lists the matching designs. */
export function NumberLookup({ query = '', className = '' }: { query?: string; className?: string }) {
  const { t, lang, label } = useI18n()
  const id = useId()
  const [value, setValue] = useState(query)
  const [typing, setTyping] = useState(false)
  const [miss, setMiss] = useState<{ text: string; no: number | null } | null>(null)
  const [empty, setEmpty] = useState(false)

  // Keep the box in step with the search shown below it (Back button, "clear", or the search at the top).
  useEffect(() => { setValue(query); setTyping(false) }, [query])

  const text = value.trim()
  const isNumber = parseDesignNumber(text) !== null
  const topics = useMemo(() => (typing && !isNumber ? searchTopics(text, lang, 4).filter(x => x.type === 'category') : []), [typing, isNumber, text, lang])
  const numbers = useMemo(() => (typing && isNumber ? searchDesigns(text).slice(0, 4).map(r => r.item) : []), [typing, isNumber, text])

  const done = () => { setTyping(false); (document.activeElement as HTMLElement | null)?.blur() }
  const openNo = (no: number) => { done(); setValue(query); openDesign(no) }
  const openCategory = (category: DesignCategory) => { addRecent(text); done(); setValue(''); navigate(catalogueUrl({ category: slugOf(category) }), { scroll: false }); showResults() }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setMiss(null); setEmpty(false)
    if (!text) return setEmpty(true)
    const no = parseDesignNumber(text)
    if (no !== null) return findByNo(no) ? openNo(no) : setMiss({ text, no })
    if (!searchDesigns(text).length) {
      // "haram 254": use the number if there is one.
      const inside = findByNo(Number(text.match(/\d{3,}/)?.[0]))
      return inside ? openNo(inside.no) : setMiss({ text, no: null })
    }
    addRecent(text); done()
    navigate(catalogueUrl({ q: text }), { scroll: false })
    showResults()
  }

  const row = 'flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-left transition hover:bg-wine'
  const thumb = 'size-11 flex-none rounded-lg object-cover ring-1 ring-gold/30'
  return (
    <form onSubmit={submit} noValidate role="search" className={className} aria-labelledby={`${id}-t`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor={id} id={`${id}-t`} className="font-serif text-xl sm:mr-2">{t('haveNumber')} <span className="text-gold-hi">{t('enterIt')}</span></label>
        <div className="flex flex-1 gap-2 sm:max-w-md">
          {/* 16px text: anything smaller makes iPhones zoom the page when the box is tapped. */}
          <input id={id} value={value} onChange={e => { setValue(e.target.value); setTyping(true); setMiss(null); setEmpty(false) }} type="text" enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={60} placeholder={t('numberPlaceholder')} aria-describedby={`${id}-m`} aria-invalid={miss !== null || empty} className="field min-w-0 flex-1 text-[16px]" />
          <button type="submit" className="btn btn-gold flex-none px-5"><Search size={18} /><span>{t('numberOpen')}</span></button>
        </div>
      </div>
      {!miss && (topics.length > 0 || numbers.length > 0) && (
        <ul className="mt-3 border-t border-pearl/10 pt-2">
          {topics.map(tp => {
            const category = (tp.target as { category: DesignCategory }).category
            return (
              <li key={tp.id}><button type="button" onClick={() => openCategory(category)} className={row}>
                <img src={collectionCards.find(c => c.title === category)?.image} alt="" width={44} height={44} decoding="async" className={thumb} />
                <span className="min-w-0 flex-1 text-base">{tp.label} <span className="text-pearl/60">({catalogue.filter(i => i.category === category).length})</span></span>
                <ChevronRight size={18} className="flex-none text-gold" />
              </button></li>
            )
          })}
          {numbers.map(item => (
            <li key={item.no}><button type="button" onClick={() => openNo(item.no)} className={row}>
              <img src={item.image} alt="" width={44} height={44} decoding="async" className={thumb} />
              <span className="min-w-0 flex-1 text-base"><b className="text-gold-hi">{t('noLabel')} {item.no}</b> · {label(item.category)}</span>
              <ChevronRight size={18} className="flex-none text-gold" />
            </button></li>
          ))}
        </ul>
      )}
      <div id={`${id}-m`} role="status" aria-live="polite">
        {empty && <p className="mt-3 text-base text-gold-hi">{t('numberNeed')}</p>}
        {miss && miss.no === null && <div className="mt-3 rounded-2xl border border-gold/40 bg-wine/50"><NoResults query={miss.text} /></div>}
        {miss && miss.no !== null && (
          <div className="mt-3 rounded-2xl border border-gold/40 bg-wine/50 p-4">
            <p className="text-base">{t('numberNotFound')} <b className="text-gold-hi">{t('noLabel')} {miss.no}</b>.</p>
            <p className="mt-1 text-base text-pearl/75">{t('numberNotFoundHelp')}</p>
            <a href={createNumberEnquiryUrl(miss.no)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-3"><MessageCircle size={18} />{t('askUsWa')}</a>
          </div>
        )}
      </div>
    </form>
  )
}
