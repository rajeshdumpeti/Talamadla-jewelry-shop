export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToId(id: string) {
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' }))
}

/** Go to a hash (such as a design deep link) even when it is already the current one. */
export function goToHash(hash: string) {
  history.pushState(null, '', hash)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

export const OPEN_DESIGN_EVENT = 'tvs-open-design'

/** Opens the full-size viewer for a design number (the catalogue listens for this) and puts the number in the URL. */
export function openDesign(no: number) {
  history.replaceState(null, '', `#design-${no}`)
  window.dispatchEvent(new CustomEvent<number>(OPEN_DESIGN_EVENT, { detail: no }))
}
