import { useId, useRef } from 'react'
import { ImagePlus, LoaderCircle, RotateCw, X } from 'lucide-react'
import { useI18n } from '../../i18n'
import { MAX_PHOTOS, type usePhotos } from '../../lib/photos'

export function PhotoPicker({ state, center = false, className = '' }: { state: ReturnType<typeof usePhotos>; center?: boolean; className?: string }) {
  const { t } = useI18n()
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const { photos, uploading, add, retry, remove, full } = state
  const failed = photos.some(p => p.state === 'failed')
  return (
    <div className={`${center ? 'text-center' : 'text-left'} ${className}`}>
      <input ref={input} id={id} type="file" accept="image/*" multiple hidden onChange={e => { add(e.target.files); e.target.value = '' }} />
      <div className={`flex flex-wrap items-center gap-3 ${center ? 'justify-center' : ''}`}>
        {photos.map((p, i) => {
          const name = `${t('attachPhoto')} ${i + 1}`
          return (
            <div key={p.id} className="relative size-20">
              <img src={p.url} alt={name} className={`size-full rounded-xl border object-cover ${p.state === 'failed' ? 'border-[#ff9a8a] opacity-40' : p.state === 'uploading' ? 'border-gold/40 opacity-50' : 'border-gold-hi'}`} />
              {p.state === 'uploading' && <span className="absolute inset-0 grid place-items-center text-gold-hi"><LoaderCircle size={26} className="animate-spin" aria-hidden /></span>}
              {p.state === 'failed' && p.blob && <button type="button" onClick={() => retry(p.id)} aria-label={`${t('photoRetry')}: ${name}`} className="absolute inset-0 grid cursor-pointer place-items-center rounded-xl text-pearl"><RotateCw size={26} /></button>}
              <button type="button" onClick={() => remove(p.id)} aria-label={`${t('remove')}: ${name}`} className="absolute -right-2.5 -top-2.5 grid size-8 cursor-pointer place-items-center rounded-full border border-pearl/40 bg-velvet text-pearl hover:text-gold-hi"><X size={15} /></button>
            </div>
          )
        })}
        {!full && (
          <button type="button" onClick={() => input.current?.click()} className="grid size-20 cursor-pointer place-items-center rounded-xl border border-dashed border-gold/60 text-gold-hi hover:bg-gold/10" aria-label={t('attachAdd')}>
            <ImagePlus size={24} />
          </button>
        )}
      </div>
      <p role="status" className={`mt-3 text-sm leading-6 ${failed ? 'text-gold-hi' : 'text-pearl/65'}`}>
        {uploading ? t('photoUploading') : failed ? t('photoFailed') : photos.length ? t('photoReady') : t('attachHint')} ({photos.length}/{MAX_PHOTOS})
      </p>
    </div>
  )
}
