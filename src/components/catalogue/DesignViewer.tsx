import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, MessageCircle, Minus, Phone, Plus, RotateCcw, Share2, X, ZoomIn } from 'lucide-react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { phoneHref } from '../../data/business'
import { catalogue, type CatalogueItem } from '../../data/catalogue'
import { createDesignUrl, createWhatsAppEnquiryUrl } from '../../lib/catalogueEnquiry'
import { recordViewed } from '../../lib/recentlyViewed'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'
import { DesignNo } from '../ui/DesignNo'
import { OfferTag } from '../../offer/OfferBar'
import { FullImage } from './FullImage'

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
  const activeThumb = useRef<HTMLButtonElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const down = useRef({ x: 0, y: 0 })
  const pinch = useRef<{ dist: number; zoom: number } | null>(null)
  const [pinching, setPinching] = useState(false)
  const [full, setFull] = useState(false)
  const moved = useRef(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const nav = useMemo(() => (item && items.some(i => i.no === item.no) ? items : item ? catalogue.filter(i => i.categorySlug === item.categorySlug) : []), [item, items])
  const index = item ? nav.findIndex(i => i.no === item.no) : -1
  const prev = index > 0 ? nav[index - 1] : undefined
  const next = index >= 0 && index < nav.length - 1 ? nav[index + 1] : undefined
  const similar = useMemo(() => (item ? catalogue.filter(i => i.categorySlug === item.categorySlug) : []), [item])

  const updateBounds = useCallback(() => {
    const a = frameRef.current, i = imgRef.current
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
    setFull(false)
    setSrc(item.image)
    recordViewed(item.id)
    let alive = true
    const big = new Image()
    big.src = item.imageLarge
    big.onload = () => { if (alive) setSrc(item.imageLarge) }
    return () => { alive = false }
  }, [item])

  // Keep the current design's thumbnail in view in the strip.
  useEffect(() => { activeThumb.current?.scrollIntoView({ block: 'nearest', inline: 'center' }) }, [item])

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
      if (e.key === 'Escape') { if (full) setFull(false); else onClose() }
      if (e.key === '+' || e.key === '=') setZoom(v => Math.min(4, v + 0.25))
      if (e.key === '-') setZoom(v => Math.max(1, v - 0.25))
      if (e.key === 'ArrowLeft' && zoom === 1 && !full) go(prev)
      if (e.key === 'ArrowRight' && zoom === 1 && !full) go(next)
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
  }, [item, onClose, go, prev, next, zoom, full])

  useEffect(() => {
    if (!item) return
    const frame = requestAnimationFrame(updateBounds)
    const ro = new ResizeObserver(updateBounds)
    if (frameRef.current) ro.observe(frameRef.current)
    return () => { cancelAnimationFrame(frame); ro.disconnect() }
  }, [item, updateBounds, src])

  const reset = () => { setZoom(1); animate(x, 0, { duration: 0.2 }); animate(y, 0, { duration: 0.2 }) }
  const saved = item ? list.has(item.id) : false

  const spread = () => {
    const [a, b] = Array.from(pointers.current.values())
    return Math.hypot(a.x - b.x, a.y - b.y)
  }
  const onDown = (e: ReactPointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 1) { moved.current = false; down.current = { x: e.clientX, y: e.clientY } }
    if (pointers.current.size === 2) {
      // Two fingers: pinch to zoom. This cancels any swipe that had started.
      swipe.current = null
      pinch.current = { dist: spread() || 1, zoom }
      setPinching(true)
    } else if (pointers.current.size === 1 && zoom === 1) swipe.current = { x: e.clientX, y: e.clientY }
  }
  const onMove = (e: ReactPointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return
    if (Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y) > 10) moved.current = true
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pinch.current && pointers.current.size === 2) setZoom(Math.min(4, Math.max(1, pinch.current.zoom * (spread() / pinch.current.dist))))
  }
  const onUp = (e: ReactPointerEvent) => {
    const wasPinching = !!pinch.current
    pointers.current.delete(e.pointerId)
    if (wasPinching) {
      moved.current = true
      if (pointers.current.size < 2) { pinch.current = null; setPinching(false); setZoom(v => (v < 1.08 ? 1 : v)) }
      swipe.current = null
      return
    }
    const s = swipe.current; swipe.current = null
    if (!s || zoom !== 1) return
    const dx = e.clientX - s.x, dy = e.clientY - s.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? next : prev)
  }
  const onCancel = (e: ReactPointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) { pinch.current = null; setPinching(false) }
    swipe.current = null
  }

  const numberLabel = item ? `${t('noLabel')} ${item.no}` : ''
  const shareHref = item ? `https://wa.me/?text=${encodeURIComponent(`${t('shareMessage')}: ${t('noLabel')} ${item.no}\n${createDesignUrl(item)}`)}` : ''

  return (
    <AnimatePresence>
      {item && (
        <div ref={dialogRef} className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby="viewer-title">
          <motion.button aria-label={t('close')} tabIndex={-1} className="absolute inset-0 size-full cursor-default bg-velvet-deep/80 backdrop-blur-sm" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <div className="pointer-events-none absolute inset-0 grid place-items-center p-2 sm:p-6">
            <motion.section initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="pointer-events-auto flex h-[min(96svh,900px)] w-full max-w-[1000px] flex-col overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/40 bg-velvet shadow-2xl">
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
              <div ref={areaRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onCancel} className="relative flex min-h-[300px] flex-1 touch-none items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#4a1424,#1f0a10_75%)] px-3 pb-14 pt-3 sm:px-5 sm:pt-5">
                {/* Square photo frame, sized from the space left in the popup (cqw/cqh need the size container), so the whole piece always shows. */}
                <div className="flex size-full items-center justify-center [container-type:size]">
                <div ref={frameRef} className="relative aspect-square flex-none overflow-hidden rounded-2xl border border-gold/25 bg-velvet-deep shadow-2xl" style={{ width: 'min(100cqw, 100cqh)' }}>
                  <img src={item.image} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-50 blur-2xl" />
                  <motion.img key={item.no} ref={imgRef} src={src || item.image} alt={item.alt} style={{ x, y }} animate={{ scale: zoom }} transition={pinching ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 26 }} drag={zoom > 1 && !pinching} dragConstraints={bounds} dragElastic={0.04} dragMomentum={false} onLoad={updateBounds} onClick={() => { if (!moved.current && !pinching) setFull(true) }} draggable={false} className={`relative size-full select-none object-contain ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`} />
                </div>
                </div>
                {zoom > 1 && <p className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-velvet-deep/80 px-3 py-1.5 text-xs text-pearl/80">{t('dragHint')}</p>}
                {prev && <button onClick={() => go(prev)} aria-label={t('prevDesign')} className="absolute left-2 top-1/2 z-10 grid size-11 -translate-y-1/2 max-md:bottom-1.5 max-md:top-auto max-md:translate-y-0 cursor-pointer place-items-center rounded-full border border-pearl/25 bg-velvet-deep/80 backdrop-blur hover:border-gold-hi hover:text-gold-hi"><ChevronLeft size={22} /></button>}
                {next && <button onClick={() => go(next)} aria-label={t('nextDesign')} className="absolute right-2 top-1/2 z-10 grid size-11 -translate-y-1/2 max-md:bottom-1.5 max-md:top-auto max-md:translate-y-0 cursor-pointer place-items-center rounded-full border border-pearl/25 bg-velvet-deep/80 backdrop-blur hover:border-gold-hi hover:text-gold-hi"><ChevronRight size={22} /></button>}
                <div className="absolute inset-x-0 bottom-2.5 flex justify-center">
                  {/* Phones and tablets: two-finger pinch. Mouse users get the - / + buttons. */}
                  <div className="pointer-fine:hidden">
                    {zoom > 1 ? (
                      <button onClick={reset} aria-label={t('resetZoom')} className="flex h-9 cursor-pointer items-center gap-2 rounded-full border border-pearl/25 bg-velvet-deep/90 px-4 text-sm"><RotateCcw size={15} />{Math.round(zoom * 100)}%</button>
                    ) : (
                      <p className="flex h-9 items-center gap-2 rounded-full bg-velvet-deep/70 px-4 text-sm text-pearl/75"><ZoomIn size={15} />{t('pinchHint')}</p>
                    )}
                  </div>
                  <div className="hidden h-10 items-center rounded-full border border-pearl/20 bg-velvet-deep/90 px-1 pointer-fine:flex">
                    <button onClick={() => setZoom(v => Math.max(1, v - 0.25))} disabled={zoom <= 1} aria-label={t('zoomOut')} className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:cursor-not-allowed disabled:opacity-30"><Minus size={16} /></button>
                    <span className="w-14 text-center text-sm tabular-nums">{Math.round(zoom * 100)}%</span>
                    <button onClick={() => setZoom(v => Math.min(4, v + 0.25))} disabled={zoom >= 4} aria-label={t('zoomIn')} className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:cursor-not-allowed disabled:opacity-30"><Plus size={16} /></button>
                    <button onClick={reset} disabled={zoom === 1} aria-label={t('resetZoom')} className="ml-1 grid size-8 cursor-pointer place-items-center rounded-full border-l border-pearl/15 hover:bg-pearl/10 disabled:opacity-30"><RotateCcw size={14} /></button>
                  </div>
                </div>
              </div>
              {similar.length > 1 && (
                <div className="flex-none border-t border-pearl/10 px-3 pb-1 pt-2 sm:px-6 [@media(max-height:700px)]:hidden">
                  <div className="flex items-center justify-between gap-3"><p className="text-sm text-gold">{t('moreLike')}</p><OfferTag /></div>
                  <div className="scrollbar-none mt-1.5 flex gap-2 overflow-x-auto pb-1">
                    {similar.map(s => (
                      <button key={s.no} ref={s.no === item.no ? activeThumb : undefined} onClick={() => go(s)} aria-label={`${t('noLabel')} ${s.no}`} aria-current={s.no === item.no ? 'true' : undefined} className={`relative size-14 flex-none cursor-pointer overflow-hidden rounded-lg hover:ring-gold-hi ${s.no === item.no ? 'opacity-100 ring-2 ring-gold-hi' : 'opacity-80 ring-1 ring-gold/30'}`} style={{ backgroundColor: s.color }}>
                        <img src={s.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex-none border-t border-pearl/10 p-3 sm:p-5 lg:py-3">
                {item.sheet && <p className="mb-3 text-base leading-6 text-pearl/80">{t('sheetNote')}</p>}
                <OfferTag className={`mb-2 text-center ${similar.length > 1 ? 'hidden [@media(max-height:700px)]:block' : ''}`} />
                <div className="grid gap-2.5 lg:grid-cols-2">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a href={phoneHref} className="btn btn-gold min-h-14 text-base"><Phone size={20} />{t('callAbout').replace('{no}', numberLabel)}</a>
                  <a href={createWhatsAppEnquiryUrl(item)} target="_blank" rel="noopener noreferrer" className="btn btn-line-gold min-h-14 text-base"><MessageCircle size={20} />{t('waAbout').replace('{no}', numberLabel)}</a>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button onClick={() => list.toggle(item.id)} aria-pressed={saved} className="btn btn-line">{saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}{saved ? t('saved') : t('save')}</button>
                  <a href={shareHref} target="_blank" rel="noopener noreferrer" className="btn btn-line"><Share2 size={18} />{t('shareWa')}</a>
                </div>
                </div>
              </div>
            </motion.section>
          </div>
          {full && <FullImage src={src || item.imageLarge} alt={item.alt} label={numberLabel} onClose={() => setFull(false)} />}
        </div>
      )}
    </AnimatePresence>
  )
}
