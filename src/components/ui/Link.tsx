import type { AnchorHTMLAttributes } from 'react'
import { navigate } from '../../lib/router'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; replace?: boolean; modal?: boolean; noScroll?: boolean }

/** A normal link that changes page without reloading. Open-in-new-tab, copy-link and middle-click still work. */
export function Link({ to, replace, modal, noScroll, onClick, ...rest }: Props) {
  return (
    <a
      href={to}
      onClick={e => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === '_blank') return
        e.preventDefault()
        navigate(to, { replace, state: modal ? { modal: true } : null, scroll: !noScroll })
      }}
      {...rest}
    />
  )
}
