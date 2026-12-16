import { Children, useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useI18n } from '../../i18n'
import { prefersReducedMotion } from '../../lib/nav'
import { cn } from '../../lib/utils'

/**
 * A row of cards that scrolls sideways using native CSS scroll-snap.
 * Swipe works on touch, arrows show on desktop, the keyboard can use Left/Right/Home/End,
 * and a thin bar shows how far along the row you are.
 * `autoplayMs` is optional: it is slow, pauses on hover and focus, can be paused with a button,
 * and never runs when the visitor prefers reduced motion.
 */
export function Carousel({ label, children, autoplayMs, itemClass = 'w-[62vw] max-w-[260px] sm:w-[250px]' }: { label: string; children: ReactNode; autoplayMs?: number; itemClass?: string }) {
  const { t } = useI18n()
  const track = useRef<HTMLUListElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const [state, setState] = useState({ prev: false, next: false, ratio: 1, pos: 0 })
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && prefersReducedMotion())
  const items = Children.toArray(children)

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setState({ prev: el.scrollLeft > 4, next: el.scrollLeft < max - 4, ratio: el.scrollWidth ? Math.min(1, el.clientWidth / el.scrollWidth) : 1, pos: max > 0 ? el.scrollLeft / max : 0 })
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    let raf = 0
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure) }
    el.addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    measure()
    return () => { cancelAnimationFrame(raf); el.removeEventListener('scroll', onScroll); ro.disconnect() }
  }, [measure, items.length])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    if (!wrap.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  const step = () => {
    const el = track.current
    const first = el?.firstElementChild as HTMLElement | null
    return first ? first.offsetWidth + 20 : (el?.clientWidth ?? 300) * 0.8
  }
  const go = useCallback((dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * step() * (window.innerWidth >= 768 ? 2 : 1), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [])

  const playing = Boolean(autoplayMs) && !reduced && !userPaused && !hover && !focus && visible
  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      const el = track.current
      if (!el) return
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: step(), behavior: 'smooth' })
    }, autoplayMs)
    return () => window.clearInterval(id)
  }, [playing, autoplayMs])

  const onKey = (e: KeyboardEvent) => {
    if (e.target !== track.current) return
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    else if (e.key === 'Home') { e.preventDefault(); track.current?.scrollTo({ left: 0 }) }
    else if (e.key === 'End') { e.preventDefault(); track.current?.scrollTo({ left: track.current.scrollWidth }) }
  }

  const arrow = 'absolute top-[38%] z-10 hidden size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-gold/50 bg-velvet-deep/90 text-gold-hi shadow-lg backdrop-blur transition hover:bg-gold hover:text-velvet disabled:pointer-events-none disabled:opacity-0 md:grid'
  const overflowing = state.ratio < 0.999
  return (
    <div ref={wrap} className="relative" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setFocus(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false) }}>
      <ul ref={track} tabIndex={0} role="region" aria-roledescription={t('carouselLabel')} aria-label={label} onKeyDown={onKey}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-3 sm:mx-0 sm:px-0 motion-reduce:scroll-auto" style={{ scrollPaddingInline: '1rem' }}>
        {items.map((child, i) => <li key={i} className={cn('flex-none snap-start', itemClass)}>{child}</li>)}
      </ul>
      <button className={cn(arrow, '-left-5')} onClick={() => go(-1)} disabled={!state.prev} aria-label={t('carouselPrev')} tabIndex={state.prev ? 0 : -1}><ChevronLeft size={22} /></button>
      <button className={cn(arrow, '-right-5')} onClick={() => go(1)} disabled={!state.next} aria-label={t('carouselNext')} tabIndex={state.next ? 0 : -1}><ChevronRight size={22} /></button>
      {overflowing && (
        <div className="mt-2 flex items-center gap-4">
          <div role="presentation" aria-hidden className="relative h-[3px] flex-1 rounded-full bg-pearl/15">
            <div className="absolute inset-y-0 rounded-full bg-gold-hi" style={{ width: `${state.ratio * 100}%`, left: `${state.pos * (1 - state.ratio) * 100}%` }} />
          </div>
          {autoplayMs && !reduced && (
            <button onClick={() => setUserPaused(v => !v)} aria-label={userPaused ? t('carouselPlay') : t('carouselPause')} className="grid size-11 flex-none place-items-center rounded-full border border-gold/40 text-gold-hi hover:bg-gold hover:text-velvet">
              {userPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
