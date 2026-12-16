import { useEffect } from 'react'
import { useI18n } from '../../i18n'
import { useRates } from '../../lib/useRates'
import { inr } from '../../lib/utils'

const HEIGHT = 32

/** Slim strip of today's rates. Hidden when there are no rates or they are older than a week (see useRates). */
export function RateStrip() {
  const { t, lang } = useI18n()
  const { rates, any } = useRates()
  useEffect(() => {
    const root = document.documentElement
    if (any) root.style.setProperty('--strip-h', `${HEIGHT}px`)
    return () => { root.style.removeProperty('--strip-h') }
  }, [any])
  if (!any) return null
  const date = rates.updated ? new Date(rates.updated).toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'short' }) : ''
  const items = [[t('rateGold24'), rates.gold24], [t('rateGold22'), rates.gold22], [t('rateSilver'), rates.silver]] as const
  return (
    <a href="#estimate" aria-label={t('rateStrip')} style={{ height: HEIGHT }} className="scrollbar-none fixed inset-x-0 top-0 z-50 flex items-center justify-start gap-x-3 overflow-x-auto whitespace-nowrap bg-wine px-3 text-[11.5px] min-[560px]:justify-center min-[560px]:gap-x-4 min-[560px]:text-xs text-pearl/85 transition hover:text-gold-hi">
      <span className="hidden font-semibold text-gold-hi sm:inline">{t('rateStrip')}</span>
      {items.filter(([, v]) => v !== null).map(([label, v]) => <span key={label}>{label} <b className="font-semibold text-pearl">{inr(v as number)}</b>{t('perGram')}</span>)}
      {date && <span className="text-pearl/60"><span className="hidden sm:inline">{t('rateStripUpdated')} </span>{date}</span>}
    </a>
  )
}
