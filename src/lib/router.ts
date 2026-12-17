import { useMemo, useSyncExternalStore } from 'react'
import { byNo, categoryBySlug, slugOf } from '../data/catalogue'
import { requestMountAll } from './mountAll'

/*
 * A very small router, enough for three kinds of page, so no routing library is needed:
 *   /                              home
 *   /catalogue                     everything
 *   /catalogue/bangles             one category (tab)
 *   /catalogue/bangles/112         one design open in the viewer
 *   /catalogue/112                 same, the category is found from the number
 *   /catalogue?q=jhumka            search results
 */
export type CatalogueRoute = { name: 'catalogue'; category: string | null; no: number | null; q: string }
export type Route = { name: 'home' } | CatalogueRoute

const listeners = new Set<() => void>()
const notify = () => listeners.forEach(l => l())
if (typeof window !== 'undefined') window.addEventListener('popstate', notify)

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }
const snapshot = () => location.pathname + location.search

export function parseRoute(pathname: string, search: string): Route {
  const parts = pathname.split('/').filter(Boolean)
  if (parts[0] !== 'catalogue') return { name: 'home' }
  const q = (new URLSearchParams(search).get('q') ?? '').slice(0, 80)
  const [a, b] = [parts[1], parts[2]]
  let category: string | null = null
  let no: number | null = null
  if (a && /^\d+$/.test(a)) no = Number(a)
  else if (a) { category = categoryBySlug(a) ? a : null; if (b && /^\d+$/.test(b)) no = Number(b) }
  // A design number from a link decides the category, so shared links always show the right tab.
  if (no !== null) { const item = byNo.get(no); if (item) category = item.categorySlug; else no = null }
  return { name: 'catalogue', category, no, q }
}

export function useRoute(): Route {
  const key = useSyncExternalStore(subscribe, snapshot, () => '/')
  return useMemo(() => { const [p, s = ''] = key.split('?'); return parseRoute(p, s ? `?${s}` : '') }, [key])
}

export const designUrl = (no: number, q = '') => {
  const item = byNo.get(no)
  return `/catalogue/${item ? `${item.categorySlug}/` : ''}${no}${q ? `?q=${encodeURIComponent(q)}` : ''}`
}
export const catalogueUrl = ({ category, q }: { category?: string | null; q?: string } = {}) =>
  `/catalogue${category ? `/${category}` : ''}${q ? `?q=${encodeURIComponent(q)}` : ''}`
export const categoryUrl = (categoryName: string) => catalogueUrl({ category: slugOf(categoryName) })

const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')

export function scrollToHash(hash: string, tries = 12) {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  if (!id) return
  // Ask lazily-loaded sections to appear first so the target does not move once we start scrolling.
  requestMountAll()
  requestAnimationFrame(() => {
    const el = document.getElementById(id)
    if (!el) { if (tries > 0) scrollToHash(hash, tries - 1); return }
    el.scrollIntoView({ behavior: smooth() })
    keepAligned(el)
  })
}

/** Pictures and rows can still change the page height while it scrolls. Re-align a few times, unless the visitor takes over. */
function keepAligned(el: HTMLElement) {
  let touched = false
  const stop = () => { touched = true }
  const events = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const
  events.forEach(e => window.addEventListener(e, stop, { once: true, passive: true }))
  const want = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  for (const ms of [600, 1200, 2000]) {
    window.setTimeout(() => {
      if (!touched && Math.abs(el.getBoundingClientRect().top - want) > 6) el.scrollIntoView({ behavior: 'auto' })
      if (ms === 2000) events.forEach(e => window.removeEventListener(e, stop))
    }, ms)
  }
}

type NavOptions = { replace?: boolean; state?: unknown; scroll?: boolean }

/** Go to another page of the site without reloading it. */
export function navigate(to: string, { replace = false, state = null, scroll = true }: NavOptions = {}) {
  const url = new URL(to, location.href)
  const samePage = url.pathname === location.pathname
  if (replace) history.replaceState(state, '', url.pathname + url.search + url.hash)
  else history.pushState(state, '', url.pathname + url.search + url.hash)
  notify()
  if (!scroll) return
  if (samePage && url.search === '') {
    if (url.hash) scrollToHash(url.hash)
    else window.scrollTo({ top: 0, behavior: smooth() })
  } else if (!samePage) {
    if (url.hash) scrollToHash(url.hash)
    else window.scrollTo({ top: 0, behavior: 'auto' })
  }
}

/** Closes the viewer: goes back if the viewer was opened from this site, otherwise to the list. */
export function closeViewer(listUrl: string) {
  if ((history.state as { modal?: boolean } | null)?.modal) history.back()
  else navigate(listUrl, { replace: true, scroll: false })
}

/** Old links (#design-112, #catalogue?q=ring) keep working: turn them into the new addresses. */
export function migrateLegacyHash() {
  const h = decodeURIComponent(location.hash.replace(/^#/, ''))
  if (!h) return
  if (h.startsWith('design-')) {
    const key = h.slice('design-'.length)
    if (/^\d+$/.test(key) && byNo.has(Number(key))) navigate(designUrl(Number(key)), { replace: true, scroll: false })
  } else if (h.startsWith('catalogue')) {
    const q = new URLSearchParams(h.split('?')[1] ?? '').get('q') ?? ''
    navigate(catalogueUrl({ q }), { replace: true, scroll: false })
  }
}
