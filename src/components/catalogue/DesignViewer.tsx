import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, MessageCircle, Minus, Phone, Plus, RotateCcw, Share2, X } from 'lucide-react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { phoneHref } from '../../data/business'
import { catalogue, type CatalogueItem } from '../../data/catalogue'
import { createDesignUrl, createWhatsAppEnquiryUrl } from '../../lib/catalogueEnquiry'
import { recordViewed } from '../../lib/recentlyViewed'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'
import { DesignNo } from '../ui/DesignNo'

type Props = {
  item: CatalogueItem | null
  /** The designs the visitor is browsing, in order. Previous and next move through this list. */
  items: CatalogueItem[]
  onClose: () => void
  onNavigate: (no: number) => void
}

export function DesignViewer({ item, items, onClose, onNavigate }: Props) {
  const { t, label } = useI18n()
  const list = useEnquiryList()
  const reduced = useReducedMotion()
  const [zoom, setZoom] = useState(1)
  const [bounds, setBounds] = useState({ left: 0, right: 0, top: 0, bottom: 0 })
  const [src, setSrc] = useState('')
  const dialogRef = useRef<HTMLDivElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const nav = useMemo(() => (item && items.some(i => i.no === item.no) ? items : item ? catalogue.filter(i => i.categorySlug === item.categorySlug) : []), [item, items])
  const index = item ? nav.findIndex(i => i.no === item.no) : -1
  const prev = index > 0 ? nav[index - 1] : undefined
  const next = index >= 0 && index < nav.length - 1 ? nav[index + 1] : undefined
  const similar = useMemo(() => (item ? catalogue.filter(i => i.categorySlug === item.categorySlug && i.no !== item.no).slice(0, 14) : []), [item])

  const updateBounds = useCallback(() => {
    const a = areaRef.current, i = imgRef.current
    if (!a || !i) return
    const h = Math.max(0, (i.offsetWidth * zoom - a.clientWidth) / 2)
    const v = Math.max(0, (i.offsetHeight * zoom - a.clientHeight) / 2)
    setBounds({ left: -h, right: h, top: -v, bottom: v })
    if (zoom === 1) { animate(x, 0, { duration: 0.2 }); animate(y, 0, { duration: 0.2 }) }
    else { x.set(Math.max(-h, Math.min(h, x.get()))); y.set(Math.max(-v, Math.min(v, y.get()))) }
  }, [x, y, zoom])

  // Show the small picture straight away (it is already loaded), then swap in the bigger one.
  useEffect(() => {
    if (!item) return
    setZoom(1)
    setSrc(item.image)
    recordViewed(item.id)
    let alive = true
    const big = new Image()
    big.src = item.imageLarge
    big.onload = () => { if (alive) setSrc(item.imageLarge) }
    return () => { alive = false }
  }, [item])

  // Get the neighbouring pictures ready so next and previous feel instant.
  useEffect(() => {
    for (const n of [prev, next]) if (n) new Image().src = n.imageLarge
  }, [prev, next])

  const go = useCallback((n?: CatalogueItem) => { if (n) onNavigate(n.no) }, [onNavigate])

  useEffect(() => {
    if (!item) return
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === '+' || e.key === '=') setZoom(v => Math.min(4, v + 0.25))
      if (e.key === '-') setZoom(v => Math.max(1, v - 0.25))
      if (e.key === 'ArrowLeft' && zoom === 1) go(prev)
      if (e.key === 'ArrowRight' && zoom === 1) go(next)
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
  }, [item, onClose, go, prev, next, zoom])

  useEffect(() => {
    if (!item) return
    const frame = requestAnimationFrame(updateBounds)
    const ro = new ResizeObserver(updateBounds)
    if (areaRef.current) ro.observe(areaRef.current)
    return () => { cancelAnimationFrame(frame); ro.disconnect() }
  }, [item, updateBounds, src])

  const reset = () => { setZoom(1); animate(x, 0, { duration: 0.2 }); animate(y, 0, { duration: 0.2 }) }
  const saved = item ? list.has(item.id) : false

  const onDown = (e: ReactPointerEvent) => { if (zoom === 1 && !(e.target as HTMLElement).closest('button')) swipe.current = { x: e.clientX, y: e.clientY } }
  const onUp = (e: ReactPointerEvent) => {
    const s = swipe.current; swipe.current = null
    if (!s || zoom !== 1) return
    const dx = e.clientX - s.x, dy = e.clientY - s.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? next : prev)
  }

  const numberLabel = item ? `${t('noLabel')} ${item.no}` : ''
  const shareHref = item ? `https://wa.me/?text=${encodeURIComponent(`${t('shareMessage')}: ${t('noLabel')} ${item.no}\n${createDesignUrl(item)}`)}` : ''

  return (
    <AnimatePresence>
      {item && (
        <div ref={dialogRef} className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby="viewer-title">
          <motion.button aria-label={t('close')} tabIndex={-1} className="absolute inset-0 size-full cursor-default bg-velvet-deep/80 backdrop-blur-sm" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <div className="pointer-events-none absolute inset-0 grid place-items-center p-2 sm:p-6">
            <motion.section initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="pointer-events-auto flex h-[min(96svh,900px)] w-full max-w-[1000px] flex-col overflow-hidden rounded-3xl border border-gold/40 bg-velvet shadow-2xl">
              <div className="flex h-[72px] flex-none items-center justify-between gap-3 border-b border-pearl/10 px-4 sm:px-7">
                <div className="flex min-w-0 items-center gap-3">
                  <DesignNo no={item.no} size="lg" />
                  <div className="min-w-0">
                    <p className="text-sm text-gold">{index >= 0 ? `${index + 1} ${t('ofWord')} ${nav.length}` : t('viewerLabel')}</p>
                    <h2 id="viewer-title" className="truncate text-xl">{label(item.category)}</h2>
                  </div>
                </div>
                <button autoFocus onClick={onClose} aria-label={t('close')} className="grid size-11 flex-none cursor-pointer place-items-center rounded-full border border-pearl/25 transition hover:border-gold-hi hover:text-gold-hi"><X size={20} /></button>
              </div>
              <div ref={areaRef} onPointerDown={onDown} onPointerUp={onUp} className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#4a1424,#1f0a10_75%)] p-3 sm:p-5">
                <motion.img key={item.no} ref={imgRef} src={src || item.image} alt={item.alt} width={item.w} height={item.h} style={{ x, y }} animate={{ scale: zoom }} transition={{ type: 'spring', stiffness: 240, damping: 26 }} drag={zoom > 1} dragConstraints={bounds} dragElastic={0.04} dragMomentum={false} onLoad={updateBounds} onDoubleClick={() => (zoom > 1 ? reset() : setZoom(2))} draggable={false} className={`max-h-full max-w-full select-none rounded-2xl object-contain shadow-2xl ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`} />
                {zoom > 1 && <p className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-velvet-deep/80 px-3 py-1.5 text-xs text-pearl/80">{t('dragHint')}</p>}
                {prev && <button onClick={() => go(prev)} aria-label={t('prevDesign')} className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-pearl/25 bg-velvet-deep/80 backdrop-blur hover:border-gold-hi hover:text-gold-hi"><ChevronLeft size={22} /></button>}
                {next && <button onClick={() => go(next)} aria-label={t('nextDesign')} className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-pearl/25 bg-velvet-deep/80 backdrop-blur hover:border-gold-hi hover:text-gold-hi"><ChevronRight size={22} /></button>}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-pearl/20 bg-velvet-deep/90 p-1 shadow-xl backdrop-blur">
                  <button onClick={() => setZoom(v => Math.max(1, v - 0.25))} disabled={zoom <= 1} aria-label={t('zoomOut')} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:cursor-not-allowed disabled:opacity-30"><Minus size={18} /></button>
                  <span className="w-12 text-center text-xs tabular-nums">{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(v => Math.min(4, v + 0.25))} disabled={zoom >= 4} aria-label={t('zoomIn')} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:cursor-not-allowed disabled:opacity-30"><Plus size={18} /></button>
                  <button onClick={reset} aria-label={t('resetZoom')} className="grid size-11 cursor-pointer place-items-center rounded-full border-l border-pearl/15 hover:bg-pearl/10"><RotateCcw size={16} /></button>
                </div>
              </div>
              {similar.length > 0 && (
                <div className="flex-none border-t border-pearl/10 px-3 pb-1 pt-2 sm:px-6">
                  <p className="text-sm text-gold">{t('moreLike')}</p>
                  <div className="scrollbar-none mt-1.5 flex gap-2 overflow-x-auto pb-1">
                    {similar.map(s => (
                      <button key={s.no} onClick={() => go(s)} aria-label={`${t('noLabel')} ${s.no}`} className="relative size-14 flex-none cursor-pointer overflow-hidden rounded-lg ring-1 ring-gold/30 hover:ring-gold-hi" style={{ backgroundColor: s.color }}>
                        <img src={s.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="max-h-[42%] flex-none overflow-y-auto border-t border-pearl/10 p-3 sm:p-5">
                {item.sheet && <p className="mb-3 text-base leading-6 text-pearl/80">{t('sheetNote')}</p>}
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a href={phoneHref} className="btn btn-gold min-h-14 text-base"><Phone size={20} />{t('callAbout').replace('{no}', numberLabel)}</a>
                  <a href={createWhatsAppEnquiryUrl(item)} target="_blank" rel="noopener noreferrer" className="btn btn-line-gold min-h-14 text-base"><MessageCircle size={20} />{t('waAbout').replace('{no}', numberLabel)}</a>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  <button onClick={() => list.toggle(item.id)} aria-pressed={saved} className="btn btn-line">{saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}{saved ? t('saved') : t('save')}</button>
                  <a href={shareHref} target="_blank" rel="noopener noreferrer" className="btn btn-line"><Share2 size={18} />{t('shareWa')}</a>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
