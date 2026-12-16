import { useId, useState, type FormEvent } from 'react'
import { MessageCircle, Search } from 'lucide-react'
import { useI18n } from '../../i18n'
import { createNumberEnquiryUrl } from '../../lib/catalogueEnquiry'
import { findByNo, parseDesignNumber } from '../../lib/designNo'
import { openDesign } from '../../lib/nav'

/** "Have a design number? Enter it": opens the design, or says the number does not exist and offers WhatsApp. */
export function NumberLookup({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  const id = useId()
  const [value, setValue] = useState('')
  const [miss, setMiss] = useState<string | null>(null)
  const [empty, setEmpty] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const no = parseDesignNumber(value)
    setMiss(null); setEmpty(false)
    if (no === null) return setEmpty(true)
    const item = findByNo(no)
    if (!item) return setMiss(String(no))
    openDesign(item.no)
    setValue('')
  }

  return (
    <form onSubmit={submit} noValidate className={className} aria-labelledby={`${id}-t`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor={id} id={`${id}-t`} className="font-serif text-xl sm:mr-2">{t('haveNumber')} <span className="text-gold-hi">{t('enterIt')}</span></label>
        <div className="flex flex-1 gap-2 sm:max-w-sm">
          <input id={id} value={value} onChange={e => { setValue(e.target.value); setMiss(null); setEmpty(false) }} inputMode="numeric" pattern="[0-9]*" enterKeyHint="go" autoComplete="off" maxLength={8} placeholder={t('numberPlaceholder')} aria-describedby={`${id}-m`} aria-invalid={miss !== null || empty} className="field min-w-0 flex-1 text-lg tabular-nums" />
          <button type="submit" className="btn btn-gold flex-none px-5"><Search size={18} /><span>{t('numberOpen')}</span></button>
        </div>
      </div>
      <div id={`${id}-m`} role="status" aria-live="polite">
        {empty && <p className="mt-3 text-base text-gold-hi">{t('numberNeed')}</p>}
        {miss !== null && (
          <div className="mt-3 rounded-2xl border border-gold/40 bg-wine/50 p-4">
            <p className="text-base">{t('numberNotFound')} <b className="text-gold-hi">{t('noLabel')} {miss}</b>.</p>
            <p className="mt-1 text-base text-pearl/75">{t('numberNotFoundHelp')}</p>
            <a href={createNumberEnquiryUrl(miss)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-3"><MessageCircle size={18} />{t('askUsWa')}</a>
          </div>
        )}
      </div>
    </form>
  )
}
