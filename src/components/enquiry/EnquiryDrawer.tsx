import { useEffect, useRef, useState } from 'react'
import { ChevronRight, MessageCircle, Trash2, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { createListEnquiryMessage } from '../../lib/catalogueEnquiry'
import { openWhatsApp } from '../../data/business'
import { usePhotos } from '../../lib/photos'
import { PhotoPicker } from './PhotoPicker'
import { useI18n } from '../../i18n'
import { DesignNo } from '../ui/DesignNo'
import { openDesign } from '../../lib/nav'
import { useEnquiryList } from '../../state/enquiryList'

export function EnquiryDrawer() {
  const { t, label } = useI18n()
  const list = useEnquiryList()
  const reduced = useReducedMotion()
  const [note, setNote] = useState('')
  const photos = usePhotos()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!list.open) return
    const prevFocus = document.activeElement as HTMLElement | null
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') list.setOpen(false)
      if (e.key === 'Tab' && panelRef.current) {
        const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], textarea'))
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); prevFocus?.focus?.() }
  }, [list.open, list])

  return (
    <AnimatePresence>
      {list.open && (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-labelledby="list-title">
          <motion.button tabIndex={-1} aria-label={t('close')} className="absolute inset-0 size-full cursor-default bg-velvet-deep/75 backdrop-blur-sm" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => list.setOpen(false)} />
          <motion.div ref={panelRef} initial={reduced ? false : { x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 36 }} className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-gold/40 bg-velvet shadow-2xl">
            <div className="flex h-[72px] flex-none items-center justify-between border-b border-pearl/10 px-5">
              <h2 id="list-title" className="text-xl">{t('listTitle')}{list.ids.length > 0 && <span className="ml-2 text-sm text-gold">{list.ids.length} {t('listCount')}</span>}</h2>
              <button autoFocus onClick={() => list.setOpen(false)} aria-label={t('close')} className="grid size-11 cursor-pointer place-items-center rounded-full border border-pearl/25 hover:border-gold-hi hover:text-gold-hi"><X size={20} /></button>
            </div>
            {list.items.length === 0 ? (
              <p className="p-6 leading-7 text-pearl/70">{t('listEmpty')}</p>
            ) : (
              <>
                <ul className="min-h-0 flex-1 divide-y divide-pearl/10 overflow-y-auto px-5">
                  {list.items.map(item => (
                    <li key={item.id} className="flex items-center gap-2 py-3">
                      <button onClick={() => { list.setOpen(false); openDesign(item.no, { fromList: true }) }} aria-label={`${t('viewLarge')}: ${t('noLabel')} ${item.no}, ${label(item.category)}`} className="flex min-h-16 min-w-0 flex-1 cursor-pointer items-center gap-4 rounded-xl p-1 text-left transition hover:bg-pearl/5">
                        <img src={item.image} alt="" loading="lazy" decoding="async" className="size-16 flex-none rounded-lg object-cover" style={{ backgroundColor: item.color }} />
                        <div className="min-w-0 flex-1"><DesignNo no={item.no} size="md" /><p className="mt-1 truncate font-serif text-lg">{label(item.category)}</p></div>
                        <ChevronRight size={18} className="flex-none text-gold" />
                      </button>
                      <button onClick={() => list.remove(item.id)} aria-label={`${t('remove')}: ${t('noLabel')} ${item.no}`} className="grid size-11 flex-none cursor-pointer place-items-center rounded-full text-pearl/60 hover:bg-pearl/10 hover:text-gold-hi"><Trash2 size={17} /></button>
                    </li>
                  ))}
                </ul>
                <div className="flex-none border-t border-pearl/10 p-5">
                  <label htmlFor="list-note" className="text-sm text-pearl/70">{t('listNote')}</label>
                  <textarea id="list-note" value={note} onChange={e => setNote(e.target.value)} rows={2} maxLength={300} className="field mt-2" />
                  <PhotoPicker state={photos} className="mt-4" />
                  <button type="button" disabled={photos.uploading} onClick={() => openWhatsApp(createListEnquiryMessage(list.items, note, photos.link))} className="btn btn-gold mt-4 w-full disabled:cursor-wait disabled:opacity-60"><MessageCircle size={18} />{photos.uploading ? t('photoUploading') : t('listSend')}</button>
                  <button onClick={list.clear} className="mt-3 min-h-11 w-full cursor-pointer py-2 text-base text-pearl/70 hover:text-gold-hi">{t('listClear')}</button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
