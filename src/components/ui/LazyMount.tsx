import { useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { MOUNT_ALL, shouldMountAll } from '../../lib/mountAll'

/**
 * Renders its children only when the visitor scrolls close to this spot.
 * Used for the picture-heavy rows on the home page, so a visitor on slow data does not download
 * them (or wait for them) before the first screen is ready. The wrapper keeps the `id`,
 * so links such as /#collections still work.
 */
export function LazyMount({ id, children, minHeight = 600, margin = 500 }: { id?: string; children: ReactNode; minHeight?: number; margin?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(shouldMountAll)
  // A link to a section further down mounts everything first, so the page does not shift while it scrolls.
  useEffect(() => {
    const all = () => flushSync(() => setOn(true))
    window.addEventListener(MOUNT_ALL, all)
    return () => window.removeEventListener(MOUNT_ALL, all)
  }, [])
  useEffect(() => {
    if (on || !ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true) }, { rootMargin: `${margin}px 0px` })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [on, margin])
  return <div ref={ref} id={id} style={on ? undefined : { minHeight }}>{on ? children : null}</div>
}
