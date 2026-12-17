import { designUrl, navigate } from './router'

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Opens the full-size viewer for a design number. Back closes it. */
export function openDesign(no: number, opts: { fromList?: boolean } = {}) {
  navigate(designUrl(no), { state: { modal: true, fromList: Boolean(opts.fromList) }, scroll: false })
}
