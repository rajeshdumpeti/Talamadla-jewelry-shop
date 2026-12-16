import { useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { hello, phoneHref, rateWhatsappHref, whatsappHref } from '../../data/business'
import { inr } from '../../lib/utils'
import { useRates } from '../../lib/useRates'
import { useI18n } from '../../i18n'
import { SectionHead } from '../ui/SectionHead'

type Metal = 'gold22' | 'gold24' | 'silver'
const GST = 0.03

export function Estimate() {
  const { t, lang } = useI18n()
  const { rates, any } = useRates()
  const [metal, setMetal] = useState<Metal>('gold22')
  const [weight, setWeight] = useState('')
  const [rateInput, setRateInput] = useState<string | null>(null)
  const [making, setMaking] = useState('')

  const metalLabel: Record<Metal, string> = { gold22: t('rateGold22'), gold24: t('rateGold24'), silver: t('rateSilver') }
  const rate = rateInput ?? (rates[metal] ? String(rates[metal]) : '')
  const w = parseFloat(weight), r = parseFloat(rate), m = parseFloat(making) || 0
  const valid = w > 0 && r > 0 && m >= 0
  const metalValue = valid ? w * r : 0
  const makingAmt = metalValue * (m / 100)
  const gst = (metalValue + makingAmt) * GST
  const total = metalValue + makingAmt + gst
  const date = rates.updated ? new Date(rates.updated).toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
  const sendUrl = whatsappHref(`${hello}, I used the estimate on your website:\n${metalLabel[metal]}, ${w} g at ₹${r}/g, making ${m}%.\nApproximate total ${inr(total)}.\nCould you confirm the exact price?`)

  return (
    <section id="estimate" className="band" aria-labelledby="estimate-title">
      <div className="shell">
        <SectionHead id="estimate-title" title={t('estTitle')} body={t('estBody')} />
        <div className="mt-10 grid overflow-hidden rounded-[2rem] bg-pearl text-pearl-ink lg:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-pearl-ink/15 p-7 sm:p-10 lg:border-b-0 lg:border-r">
            <h3 className="text-2xl">{t('rateBoard')}</h3>
            {any ? (
              <>
                <dl className="mt-6 divide-y divide-pearl-ink/15">
                  {(['gold24', 'gold22', 'silver'] as const).map(k => rates[k] && (
                    <div key={k} className="flex items-baseline justify-between py-3.5"><dt>{metalLabel[k]}</dt><dd className="font-serif text-2xl tabular-nums">{inr(rates[k]!)}</dd></div>
                  ))}
                </dl>
                <p className="mt-4 text-base text-pearl-ink/70">{t('rateUpdated')}: {date}</p>
              </>
            ) : (
              <p className="mt-5 leading-7 text-pearl-ink/75">{t('rateNone')}</p>
            )}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a className="btn border border-pearl-ink/40 hover:bg-pearl-ink hover:text-pearl" href={phoneHref}><Phone size={17} />{t('rateCall')}</a>
              <a className="btn bg-pearl-ink text-pearl hover:bg-wine-soft" href={rateWhatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />{t('rateAsk')}</a>
            </div>
          </div>
          <form className="p-7 sm:p-10" onSubmit={e => e.preventDefault()} aria-label={t('estTitle')}>
            <fieldset>
              <legend className="mb-2 text-base font-semibold">{t('estMetal')}</legend>
              <div className="flex flex-wrap gap-2">
                {(['gold22', 'gold24', 'silver'] as const).map(k => (
                  <label key={k} className="cursor-pointer">
                    <input type="radio" name="metal" className="peer sr-only" checked={metal === k} onChange={() => { setMetal(k); setRateInput(null) }} />
                    <span className="inline-flex min-h-11 items-center rounded-full border border-pearl-ink/30 px-4 text-base transition peer-checked:border-pearl-ink peer-checked:bg-pearl-ink peer-checked:text-pearl peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-wine-soft">{metalLabel[k]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="e-weight" className="text-base font-semibold">{t('estWeight')}</label><input id="e-weight" inputMode="decimal" type="number" min="0" step="0.01" value={weight} onChange={e => setWeight(e.target.value)} className="field field-light mt-2" placeholder="10" /></div>
              <div><label htmlFor="e-rate" className="text-base font-semibold">{t('estRate')}</label><input id="e-rate" inputMode="decimal" type="number" min="0" step="1" value={rate} onChange={e => setRateInput(e.target.value)} className="field field-light mt-2" /></div>
              <div className="sm:col-span-2"><label htmlFor="e-making" className="text-base font-semibold">{t('estMaking')}</label><input id="e-making" inputMode="decimal" type="number" min="0" max="100" step="0.5" value={making} onChange={e => setMaking(e.target.value)} className="field field-light mt-2" placeholder="0" aria-describedby="e-making-help" /><p id="e-making-help" className="mt-1.5 text-base text-pearl-ink/65">{t('estMakingHelp')}</p></div>
            </div>
            <div className="mt-7 rounded-2xl bg-pearl-ink/[0.07] p-5" aria-live="polite">
              {valid ? (
                <dl className="space-y-2 text-base">
                  <div className="flex justify-between"><dt>{t('estMetalValue')}</dt><dd className="tabular-nums">{inr(metalValue)}</dd></div>
                  <div className="flex justify-between"><dt>{t('estMakingAmt')}</dt><dd className="tabular-nums">{inr(makingAmt)}</dd></div>
                  <div className="flex justify-between"><dt>{t('estGst')}</dt><dd className="tabular-nums">{inr(gst)}</dd></div>
                  <div className="flex items-baseline justify-between border-t border-pearl-ink/20 pt-3"><dt className="font-semibold">{t('estTotal')}</dt><dd className="font-serif text-3xl tabular-nums">{inr(total)}</dd></div>
                </dl>
              ) : <p className="text-base text-pearl-ink/70">{t('estEmpty')}</p>}
            </div>
            <p className="mt-3 text-base text-pearl-ink/65">{t('estDisclaimer')}</p>
            <a className={`btn bg-pearl-ink text-pearl hover:bg-wine-soft mt-5 w-full sm:w-auto ${valid ? '' : 'pointer-events-none opacity-40'}`} aria-disabled={!valid} tabIndex={valid ? 0 : -1} href={valid ? sendUrl : undefined} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />{t('estSend')}</a>
          </form>
        </div>
      </div>
    </section>
  )
}
