import { useId, useRef } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { useI18n } from '../../i18n'
import { MAX_PHOTOS, type usePhotos } from '../../lib/photos'

export function PhotoPicker({ state, className = '' }: { state: ReturnType<typeof usePhotos>; className?: string }) {
  const { t } = useI18n()
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const { photos, busy, add, remove, full } = state
  return (
    <div className={className}>
      <input ref={input} id={id} type="file" accept="image/*" multiple hidden onChange={e => { add(e.target.files); e.target.value = '' }} />
      <div className="flex flex-wrap items-center justify-center gap-3">
        {photos.map((p, i) => (
          <div key={p.id} className="relative">
            <img src={p.url} alt={`${t('attachPhoto')} ${i + 1}`} className="size-20 rounded-xl border border-gold/40 object-cover" />
            <button type="button" onClick={() => remove(p.id)} aria-label={`${t('remove')}: ${t('attachPhoto')} ${i + 1}`} className="absolute -right-2 -top-2 grid size-7 cursor-pointer place-items-center rounded-full border border-pearl/40 bg-velvet text-pearl hover:text-gold-hi"><X size={14} /></button>
          </div>
        ))}
        {!full && (
          <button type="button" onClick={() => input.current?.click()} disabled={busy} className="grid size-20 cursor-pointer place-items-center rounded-xl border border-dashed border-gold/60 text-gold-hi hover:bg-gold/10 disabled:opacity-50" aria-label={t('attachAdd')}>
            <ImagePlus size={24} />
          </button>
        )}
      </div>
      <p className="mt-3 text-sm leading-6 text-pearl/65">{photos.length ? t('attachDesktopNote') : t('attachHint')} ({photos.length}/{MAX_PHOTOS})</p>
    </div>
  )
}
