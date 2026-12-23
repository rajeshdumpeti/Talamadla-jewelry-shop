import { lazy, Suspense, useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { markSeen, offerText, seenToday, useOfferDaysLeft } from './newYear'

// Loaded only while the offer is running, so the site stays light the rest of the year.
const NewYearPopup = lazy(() => import('./NewYearPopup'))
const HEIGHT = 36

/** Everything for the New Year offer: the bar at the top of every page and the popup. */
export function NewYearOffer() {
  const { lang } = useI18n()
  const t = offerText[lang]
  const days = useOfferDaysLeft()
  const active = days > 0
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!active) { setOpen(false); return }
    const root = document.documentElement
    root.style.setProperty('--offer-h', `${HEIGHT}px`)
    // A short pause lets the page appear first.
    const id = seenToday() ? undefined : setTimeout(() => { markSeen(); setOpen(true) }, 900)
    return () => { clearTimeout(id); root.style.removeProperty('--offer-h') }
  }, [active])

  if (!active) return null
  const when = days === 1 ? t.last : days <= 3 ? t.left.replace('{n}', String(days)) : t.ends
  return (
    <>
      <button onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`${t.bar}. ${when}. ${t.open}`} style={{ height: HEIGHT }} className="fixed inset-x-0 top-0 z-50 flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[linear-gradient(115deg,#b78529,#e6c16f_52%,#c4922f)] px-3 text-[12px] font-semibold leading-none text-velvet min-[400px]:text-[13px] sm:gap-3 sm:text-sm">
        <span className="truncate leading-normal">{t.bar}</span>
        <span className="flex-none rounded-full bg-velvet px-2 py-1 text-[11px] leading-none text-gold-hi sm:text-xs">{when}</span>
        <ChevronRight size={15} className="flex-none max-[359px]:hidden" aria-hidden />
      </button>
      <Suspense fallback={null}>{open && <NewYearPopup onClose={() => setOpen(false)} />}</Suspense>
    </>
  )
}

/** Small reminder inside a design's popup. */
export function OfferTag({ className = '' }: { className?: string }) {
  const { lang } = useI18n()
  if (useOfferDaysLeft() === 0) return null
  return <p className={`text-sm font-semibold text-gold-hi ${className}`}>{offerText[lang].tag}</p>
}
