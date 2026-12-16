import { useCallback, useEffect, useRef, useState } from 'react'
import { Bookmark, BookmarkCheck, MessageCircle, Minus, Phone, Plus, RotateCcw, X } from 'lucide-react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { phoneHref } from '../../data/business'
import type { CatalogueItem } from '../../data/catalogue'
import { DesignNo } from '../ui/DesignNo'
import { createWhatsAppEnquiryUrl } from '../../lib/catalogueEnquiry'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'

export function DesignViewer({ item, onClose }: { item: CatalogueItem | null; onClose: () => void }) {
  const { t, label } = useI18n()
  const list = useEnquiryList()
  const reduced = useReducedMotion()
  const [zoom, setZoom] = useState(1)
  const [bounds, setBounds] = useState({ left: 0, right: 0, top: 0, bottom: 0 })
  const dialogRef = useRef<HTMLDivElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const updateBounds = useCallback(() => {
    const a = areaRef.current, i = imgRef.current
    if (!a || !i) return
    const h = Math.max(0, (i.offsetWidth * zoom - a.clientWidth) / 2)
    const v = Math.max(0, (i.offsetHeight * zoom - a.clientHeight) / 2)
    setBounds({ left: -h, right: h, top: -v, bottom: v })
    if (zoom === 1) { animate(x, 0, { duration: 0.2 }); animate(y, 0, { duration: 0.2 }) }
    else { x.set(Math.max(-h, Math.min(h, x.get()))); y.set(Math.max(-v, Math.min(v, y.get()))) }
  }, [x, y, zoom])

  useEffect(() => {
    if (!item) return
    setZoom(1)
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === '+' || e.key === '=') setZoom(v => Math.min(4, v + 0.25))
      if (e.key === '-') setZoom(v => Math.max(1, v - 0.25))
      if (e.key === 'Tab' && dialogRef.current) {
        const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]'))
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener('keydown', onKey); prevFocus?.focus?.() }
  }, [item, onClose])

  useEffect(() => {
    if (!item) return
    const frame = requestAnimationFrame(updateBounds)
    const ro = new ResizeObserver(updateBounds)
    if (areaRef.current) ro.observe(areaRef.current)
    return () => { cancelAnimationFrame(frame); ro.disconnect() }
  }, [item, updateBounds])

  const reset = () => { setZoom(1); animate(x, 0, { duration: 0.2 }); animate(y, 0, { duration: 0.2 }) }
  const saved = item ? list.has(item.id) : false

  return (
    <AnimatePresence>
      {item && (
        <div ref={dialogRef} className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby="viewer-title">
          <motion.button aria-label={t('close')} tabIndex={-1} className="absolute inset-0 size-full cursor-default bg-velvet-deep/80 backdrop-blur-sm" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <div className="pointer-events-none absolute inset-0 grid place-items-center p-3 sm:p-6">
            <motion.section initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="pointer-events-auto flex h-[min(92svh,900px)] w-full max-w-[1000px] flex-col overflow-hidden rounded-3xl border border-gold/40 bg-velvet shadow-2xl">
              <div className="flex h-[72px] flex-none items-center justify-between border-b border-pearl/10 px-5 sm:px-7">
                <div className="flex min-w-0 items-center gap-3">
                  <DesignNo no={item.no} size="lg" />
                  <div className="min-w-0">
                    <p className="text-sm text-gold">{t('viewerLabel')}</p>
                    <h2 id="viewer-title" className="truncate text-xl">{item.name}</h2>
                  </div>
                </div>
                <button autoFocus onClick={onClose} aria-label={t('close')} className="grid size-11 flex-none cursor-pointer place-items-center rounded-full border border-pearl/25 transition hover:border-gold-hi hover:text-gold-hi"><X size={20} /></button>
              </div>
              <div ref={areaRef} className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#4a1424,#1f0a10_75%)] p-5">
                <motion.img ref={imgRef} src={item.image} alt={item.alt} style={{ x, y }} animate={{ scale: zoom }} transition={{ type: 'spring', stiffness: 240, damping: 26 }} drag={zoom > 1} dragConstraints={bounds} dragElastic={0.04} dragMomentum={false} onLoad={updateBounds} onDoubleClick={() => (zoom > 1 ? reset() : setZoom(2))} draggable={false} className={`max-h-full max-w-full select-none rounded-2xl object-contain shadow-2xl ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`} />
                {zoom > 1 && <p className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-velvet-deep/80 px-3 py-1.5 text-xs text-pearl/80">{t('dragHint')}</p>}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-pearl/20 bg-velvet-deep/90 p-1.5 shadow-xl backdrop-blur">
                  <button onClick={() => setZoom(v => Math.max(1, v - 0.25))} disabled={zoom <= 1} aria-label={t('zoomOut')} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:cursor-not-allowed disabled:opacity-30"><Minus size={18} /></button>
                  <span className="w-14 text-center text-xs tabular-nums">{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(v => Math.min(4, v + 0.25))} disabled={zoom >= 4} aria-label={t('zoomIn')} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:cursor-not-allowed disabled:opacity-30"><Plus size={18} /></button>
                  <button onClick={reset} aria-label={t('resetZoom')} className="ml-1 grid size-11 cursor-pointer place-items-center rounded-full border-l border-pearl/15 hover:bg-pearl/10"><RotateCcw size={16} /></button>
                </div>
              </div>
              <div className="max-h-[48%] flex-none overflow-y-auto border-t border-pearl/10 p-4 sm:p-6">
                <p className="text-sm text-gold">{label(item.category)} · {label(item.audience)}</p>
                <p className="mt-1.5 text-base leading-7 text-pearl/80">{item.description}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a href={phoneHref} className="btn btn-gold min-h-14 text-base"><Phone size={20} />{t('callAbout').replace('{no}', `${t('noLabel')} ${item.no}`)}</a>
                  <a href={createWhatsAppEnquiryUrl(item)} target="_blank" rel="noopener noreferrer" className="btn btn-line-gold min-h-14 text-base"><MessageCircle size={20} />{t('waAbout').replace('{no}', `${t('noLabel')} ${item.no}`)}</a>
                </div>
                <button onClick={() => list.toggle(item.id)} aria-pressed={saved} className="btn btn-line mt-3 w-full">{saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}{saved ? t('saved') : t('save')}</button>
              </div>
            </motion.section>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
