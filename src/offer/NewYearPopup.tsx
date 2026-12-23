import { useEffect, useRef } from 'react'
import { MessageCircle, Phone, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { phoneHref } from '../data/business'
import { useI18n } from '../i18n'
import { navigate } from '../lib/router'
import { Fireworks } from './Fireworks'
import { Garland } from './Garland'
import { offerText, offerWhatsappHref } from './newYear'

export default function NewYearPopup({ onClose }: { onClose: () => void }) {
  const { lang } = useI18n()
  const t = offerText[lang]
  const reduced = useReducedMotion()
  const card = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose }, [onClose])

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    card.current?.focus({ preventScroll: true })
    // A class, not body.style, because the design popup underneath may be using that.
    document.documentElement.classList.add('offer-open')
    // Runs before the design popup's own key handling, so Escape closes only this popup.
    const onKey = (e: KeyboardEvent) => {
      e.stopImmediatePropagation()
      if (e.key === 'Escape') close.current()
      if (e.key !== 'Tab' || !card.current) return
      const f = Array.from(card.current.querySelectorAll<HTMLElement>('a[href], button'))
      const at = f.indexOf(document.activeElement as HTMLElement)
      if (e.shiftKey ? at <= 0 : at === -1 || at === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus() }
    }
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      document.documentElement.classList.remove('offer-open')
      before?.focus?.({ preventScroll: true })
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-labelledby="ny-title" aria-describedby="ny-offer">
      <motion.div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgb(74_20_36/0.9),rgb(20_5_10/0.96)_70%)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} />
      <Fireworks />
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center sm:p-6">
        <motion.div ref={card} tabIndex={-1} initial={reduced ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 26 }} className="pointer-events-auto relative max-h-full w-full max-w-[440px] overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/50 bg-velvet text-center shadow-2xl outline-none">
          <Garland className="block w-full" />
          <button onClick={onClose} aria-label={t.close} className="absolute right-3 top-14 grid size-11 cursor-pointer place-items-center rounded-full border border-pearl/30 bg-velvet-deep/80 transition hover:border-gold-hi hover:text-gold-hi"><X size={20} /></button>
          <div className="px-5 pb-5 pt-3 sm:px-8 sm:pb-7">
            <h2 id="ny-title" className={`px-10 text-gold-hi ${lang === 'te' ? 'text-2xl' : 'text-[1.7rem] sm:text-[2.1rem]'}`}>{t.greeting} <span className="block tabular-nums">2027</span></h2>
            <div id="ny-offer" className="mt-4 border-t border-gold/25 pt-4">
              <p className={`font-serif leading-tight text-pearl ${lang === 'te' ? 'text-2xl' : 'text-[1.75rem] sm:text-[2rem]'}`}>{t.offer}</p>
              <p className="mt-2 text-lg leading-snug text-pearl/85">{t.scope}</p>
            </div>
            <a href={offerWhatsappHref} target="_blank" rel="noopener noreferrer" onClick={onClose} className="btn btn-gold mt-5 min-h-14 w-full text-lg"><MessageCircle size={20} />{t.whatsapp}</a>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <a href={phoneHref} className="btn btn-line-gold px-3"><Phone size={17} className="flex-none" />{t.call}</a>
              <button onClick={() => { onClose(); navigate('/catalogue') }} className="btn btn-line cursor-pointer px-3">{t.browse}</button>
            </div>
            <p className="mt-4 text-sm leading-snug text-pearl/70">{t.terms}</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
