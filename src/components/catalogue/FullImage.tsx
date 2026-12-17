import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Minus, Plus, RotateCcw, X } from 'lucide-react'
import { animate, motion, useMotionValue } from 'motion/react'
import { useI18n } from '../../i18n'

/** The photo on its own, filling the screen. Pinch or double-tap to zoom, drag to move around, X to go back. */
export function FullImage({ src, alt, label, onClose }: { src: string; alt: string; label: string; onClose: () => void }) {
  const { t } = useI18n()
  const [zoom, setZoom] = useState(1)
  const [pinching, setPinching] = useState(false)
  const [bounds, setBounds] = useState({ left: 0, right: 0, top: 0, bottom: 0 })
  const areaRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number; zoom: number } | null>(null)
  const tap = useRef({ x: 0, y: 0, t: 0, moved: false, last: 0 })
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const updateBounds = useCallback(() => {
    const a = areaRef.current, i = imgRef.current
    if (!a || !i) return
    // Size of the picture as drawn (object-contain leaves empty space inside the element).
    const ratio = i.naturalWidth && i.naturalHeight ? i.naturalWidth / i.naturalHeight : i.offsetWidth / i.offsetHeight
    const w = Math.min(i.offsetWidth, i.offsetHeight * ratio), hh = Math.min(i.offsetHeight, i.offsetWidth / ratio)
    const h = Math.max(0, (w * zoom - a.clientWidth) / 2)
    const v = Math.max(0, (hh * zoom - a.clientHeight) / 2)
    setBounds({ left: -h, right: h, top: -v, bottom: v })
    if (zoom === 1) { animate(x, 0, { duration: 0.2 }); animate(y, 0, { duration: 0.2 }) }
    else { x.set(Math.max(-h, Math.min(h, x.get()))); y.set(Math.max(-v, Math.min(v, y.get()))) }
  }, [x, y, zoom])

  useEffect(() => {
    const frame = requestAnimationFrame(updateBounds)
    const ro = new ResizeObserver(updateBounds)
    if (areaRef.current) ro.observe(areaRef.current)
    return () => { cancelAnimationFrame(frame); ro.disconnect() }
  }, [updateBounds, src])

  const spread = () => { const [a, b] = Array.from(pointers.current.values()); return Math.hypot(a.x - b.x, a.y - b.y) }
  const onDown = (e: ReactPointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 1) tap.current = { ...tap.current, x: e.clientX, y: e.clientY, t: Date.now(), moved: false }
    if (pointers.current.size === 2) { pinch.current = { dist: spread() || 1, zoom }; tap.current.moved = true; setPinching(true) }
  }
  const onMove = (e: ReactPointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (Math.hypot(e.clientX - tap.current.x, e.clientY - tap.current.y) > 10) tap.current.moved = true
    if (pinch.current && pointers.current.size === 2) setZoom(Math.min(5, Math.max(1, pinch.current.zoom * (spread() / pinch.current.dist))))
  }
  const onUp = (e: ReactPointerEvent) => {
    const wasPinch = !!pinch.current
    pointers.current.delete(e.pointerId)
    if (wasPinch) {
      if (pointers.current.size < 2) { pinch.current = null; setPinching(false); setZoom(v => (v < 1.08 ? 1 : v)) }
      return
    }
    const now = Date.now()
    if (!tap.current.moved && now - tap.current.t < 300) {
      // Double tap: zoom in, or back out.
      if (now - tap.current.last < 320) { setZoom(v => (v > 1 ? 1 : 2.5)); tap.current.last = 0 } else tap.current.last = now
    }
  }
  const onCancel = (e: ReactPointerEvent) => { pointers.current.delete(e.pointerId); pinch.current = null; setPinching(false) }
  const reset = () => { setZoom(1); animate(x, 0, { duration: 0.2 }); animate(y, 0, { duration: 0.2 }) }

  return (
    <div className="fixed inset-0 z-10 flex flex-col bg-black" role="group" aria-label={label}>
      <div className="flex h-16 flex-none items-center justify-between px-4">
        <span className="rounded-full border border-gold/40 bg-wine px-4 py-1 text-lg font-bold text-gold-hi">{label}</span>
        <button autoFocus onClick={onClose} aria-label={t('close')} className="grid size-11 cursor-pointer place-items-center rounded-full border border-pearl/30 bg-velvet-deep/85 hover:border-gold-hi hover:text-gold-hi"><X size={20} /></button>
      </div>
      <div ref={areaRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onCancel} onWheel={e => setZoom(v => Math.min(5, Math.max(1, v - e.deltaY * 0.002)))} className="relative min-h-0 flex-1 touch-none overflow-hidden">
        <div className="absolute inset-0 p-2 sm:p-6">
          <motion.img ref={imgRef} src={src} alt={alt} draggable={false} onLoad={updateBounds} style={{ x, y }} animate={{ scale: zoom }} transition={pinching ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 26 }} drag={zoom > 1 && !pinching} dragConstraints={bounds} dragElastic={0.04} dragMomentum={false} className={`size-full select-none object-contain ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`} />
        </div>
      </div>
      <div className="flex h-16 flex-none items-center justify-center">
        <div className="flex h-11 items-center rounded-full border border-pearl/20 bg-velvet-deep/90 px-1">
          <button onClick={() => setZoom(v => Math.max(1, v - 0.5))} disabled={zoom <= 1} aria-label={t('zoomOut')} className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:opacity-30"><Minus size={16} /></button>
          <span className="w-14 text-center text-sm tabular-nums">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(v => Math.min(5, v + 0.5))} disabled={zoom >= 5} aria-label={t('zoomIn')} className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-pearl/10 disabled:opacity-30"><Plus size={16} /></button>
          <button onClick={reset} disabled={zoom === 1} aria-label={t('resetZoom')} className="ml-1 grid size-9 cursor-pointer place-items-center rounded-full border-l border-pearl/15 hover:bg-pearl/10 disabled:opacity-30"><RotateCcw size={14} /></button>
        </div>
      </div>
    </div>
  )
}
