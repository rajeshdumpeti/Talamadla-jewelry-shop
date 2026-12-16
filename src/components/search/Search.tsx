import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, Clock, Search as SearchIcon, X } from 'lucide-react'
import { categoryImages } from '../../data/categoryImages'
import type { CatalogueItem } from '../../data/catalogue'
import { openDesign as openDesignViewer } from '../../lib/nav'
import { parseDesignNumber } from '../../lib/designNo'
import { DesignNo } from '../ui/DesignNo'
import { addRecent, categoryTargets, clearRecent, getRecent, normalize, popularTargets, searchDesigns, searchTopics, type Target } from '../../lib/search'
import { useI18n } from '../../i18n'
import { cn } from '../../lib/utils'
import { NoResults } from './NoResults'

type Opt = { id: string; run: () => void }

/** Search button for the header, plus the dropdown (desktop) or full-screen overlay (mobile). */
export function SearchControl({ onApply }: { onApply: (t: Target) => void }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      const el = e.target as HTMLElement | null
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return
      e.preventDefault()
      setOpen(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = useCallback(() => { setOpen(false); requestAnimationFrame(() => opener.current?.focus({ preventScroll: true })) }, [])

  return (
    <>
      <button ref={opener} onClick={() => setOpen(true)} aria-label={t('searchOpen')} aria-haspopup="dialog" aria-expanded={open} title={`${t('searchOpen')} ( / )`} className="grid size-11 place-items-center rounded-full border border-gold/40 text-gold-hi transition hover:bg-gold hover:text-velvet">
        <SearchIcon size={18} />
      </button>
      {open && createPortal(<SearchPanel onClose={close} onApply={onApply} />, document.body)}
    </>
  )
}

function SearchPanel({ onClose, onApply }: { onClose: () => void; onApply: (t: Target) => void }) {
  const { t, lang, label } = useI18n()
  const uid = useId()
  const listId = `${uid}-list`
  const [q, setQ] = useState('')
  const [active, setActive] = useState(-1)
  const [recent, setRecent] = useState(getRecent)
  const input = useRef<HTMLInputElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  const typed = normalize(q).length > 0
  const topics = useMemo(() => searchTopics(q, lang), [q, lang])
  const designs = useMemo(() => searchDesigns(q), [q])
  const shown = designs.slice(0, 5)
  const numHit = parseDesignNumber(q) !== null && designs.length === 1 ? designs[0].item : null
  const cats = useMemo(() => {
    const all = categoryTargets(lang)
    const hit = new Set(topics.filter(x => x.target.kind === 'category').map(x => (x.target as { category: string }).category))
    return [...all.filter(c => hit.has(c.category)), ...all.filter(c => !hit.has(c.category))]
  }, [topics, lang])
  const noResults = typed && topics.length === 0 && designs.length === 0

  const applyQuery = (text: string) => { const v = text.trim(); if (!v) return; setRecent(addRecent(v)); onApply({ kind: 'query', query: v }); onClose() }
  const applyTarget = (tg: Target) => { if (tg.kind === 'query') return applyQuery(tg.query); if (typed) setRecent(addRecent(q)); onApply(tg); onClose() }
  const openDesign = (item: CatalogueItem) => { if (typed && parseDesignNumber(q) === null) setRecent(addRecent(q)); onClose(); openDesignViewer(item.no) }

  // Flat, ordered list of everything the arrow keys can reach.
  const opts: Opt[] = []
  const reg = (id: string, run: () => void) => { opts.push({ id: `${uid}-o${opts.length}`, run }); void id; return `${uid}-o${opts.length - 1}` }
  const sections: { key: string; title: string; titleId: string; row?: boolean; items: { id: string; node: (id: string, isActive: boolean) => React.ReactNode; run: () => void }[] }[] = []

  const optClass = (on: boolean) => cn('flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition', on ? 'bg-wine text-pearl ring-1 ring-gold/50' : 'hover:bg-wine/60')
  if (!typed) {
    if (recent.length) sections.push({ key: 'recent', title: t('recentTitle'), titleId: `${uid}-g-recent`, items: recent.map(r => ({ id: r, run: () => applyQuery(r), node: (id, on) => <div id={id} role="option" aria-selected={on} className={optClass(on)} onMouseDown={e => e.preventDefault()} onClick={() => applyQuery(r)}><Clock size={16} className="flex-none text-gold" /><span className="truncate">{r}</span></div> })) })
    sections.push({ key: 'popular', title: t('popularTitle'), titleId: `${uid}-g-popular`, items: popularTargets(lang).map(p => ({ id: p, run: () => applyQuery(p), node: (id, on) => <div id={id} role="option" aria-selected={on} className={optClass(on)} onMouseDown={e => e.preventDefault()} onClick={() => applyQuery(p)}><SearchIcon size={16} className="flex-none text-gold" /><span className="truncate">{p}</span></div> })) })
  } else {
    if (topics.length) sections.push({ key: 'topics', title: t('groupBrowse'), titleId: `${uid}-g-topics`, items: topics.map(tp => ({ id: tp.id, run: () => applyTarget(tp.target), node: (id, on) => (
      <div id={id} role="option" aria-selected={on} className={optClass(on)} onMouseDown={e => e.preventDefault()} onClick={() => applyTarget(tp.target)}>
        <SearchIcon size={16} className="flex-none text-gold" />
        <span className="min-w-0 flex-1 truncate">{tp.label}{tp.via && <span className="text-pearl/50"> · {t('alsoCalled')} “{tp.via}”</span>}</span>
        <span className="flex-none text-sm text-gold">{tp.type === 'category' ? t('kindCategory') : tp.type === 'occasion' ? t('kindOccasion') : t('kindTopic')}</span>
      </div>) })) })
    if (shown.length) sections.push({ key: 'designs', title: t('groupDesigns'), titleId: `${uid}-g-designs`, items: [
      ...shown.map(({ item }) => ({ id: item.id, run: () => openDesign(item), node: (id: string, on: boolean) => (
        <div id={id} role="option" aria-selected={on} className={optClass(on)} onMouseDown={e => e.preventDefault()} onClick={() => openDesign(item)}>
          <img src={item.image} alt="" width={44} height={44} loading="lazy" decoding="async" style={{ objectPosition: item.imagePosition }} className="size-11 flex-none rounded-lg object-cover ring-1 ring-gold/30" />
          <span className="min-w-0 flex-1"><span className="block truncate">{item.name}</span><span className="block truncate text-sm text-gold">{label(item.category)}</span></span><DesignNo no={item.no} size="sm" className="flex-none" />
        </div>) })),
      ...(numHit ? [] : [{ id: 'all', run: () => applyQuery(q), node: (id: string, on: boolean) => <div id={id} role="option" aria-selected={on} className={cn(optClass(on), 'font-semibold text-gold-hi')} onMouseDown={e => e.preventDefault()} onClick={() => applyQuery(q)}><span className="flex-1 truncate">{t('seeAll')} “{q.trim()}” ({designs.length})</span><ArrowRight size={16} /></div> }]),
    ] })
  }
  sections.push({ key: 'cats', title: noResults ? t('tryCategories') : t('groupCategories'), titleId: `${uid}-g-cats`, row: true, items: cats.map(c => ({ id: c.category, run: () => applyTarget({ kind: 'category', category: c.category }), node: (id, on) => (
    <div id={id} role="option" aria-selected={on} onMouseDown={e => e.preventDefault()} onClick={() => applyTarget({ kind: 'category', category: c.category })} className={cn('w-[108px] flex-none cursor-pointer md:w-[100px] rounded-xl p-1.5 text-center transition', on ? 'bg-wine ring-1 ring-gold/60' : 'hover:bg-wine/60')}>
      <img src={categoryImages[c.category].src} alt="" width={92} height={112} loading="lazy" decoding="async" style={{ objectPosition: categoryImages[c.category].position }} className="arch mx-auto h-[112px] w-[92px] object-cover ring-1 ring-gold/30 md:h-[84px] md:w-[70px]" />
      <span className="mt-2 line-clamp-2 block text-sm leading-5">{c.label}</span>
    </div>) })) })

  const rendered = sections.map(sec => ({ ...sec, nodes: sec.items.map(it => { const id = reg(it.id, it.run); return { id, it } }) }))
  const activeId = active >= 0 && opts[active] ? opts[active].id : undefined

  useEffect(() => { setActive(-1) }, [q])
  useEffect(() => { if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' }) }, [activeId])
  useEffect(() => { input.current?.focus() }, [])
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  // Escape closes; Tab stays inside the panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key === 'Tab' && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>('input, button:not(:disabled), a[href]')).filter(el => el.tabIndex >= 0)
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const onInputKey = (e: React.KeyboardEvent) => {
    const n = opts.length
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => (n ? (a + 1) % n : -1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => (n ? (a <= 0 ? n - 1 : a - 1) : -1)) }
    else if (e.key === 'Enter') {
      e.preventDefault()
      if (active >= 0 && opts[active]) { const k = opts[active].id; rendered.flatMap(s => s.nodes).find(x => x.id === k)?.it.run() }
      else if (numHit) openDesign(numHit)
      else applyQuery(q)
    }
  }

  return (
    <div className="fixed inset-0 z-[60]">
      <div aria-hidden className="absolute inset-0 hidden bg-velvet-deep/60 backdrop-blur-[2px] md:block" onMouseDown={onClose} />
      <div ref={panel} role="dialog" aria-modal="true" aria-label={t('searchOpen')} className="search-in absolute inset-0 flex flex-col bg-velvet-deep md:inset-auto md:right-4 md:top-[calc(var(--strip-h,0px)+72px)] md:max-h-[min(720px,calc(100svh-var(--strip-h,0px)-96px))] md:w-[min(700px,calc(100vw-2rem))] md:rounded-2xl md:border md:border-gold/35 md:shadow-2xl">
        <div className="flex flex-none items-center gap-2 border-b border-pearl/10 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:pt-3">
          <div className="flex min-h-12 flex-1 items-center gap-2 rounded-xl border border-gold/40 bg-black/20 px-3 focus-within:border-gold-hi focus-within:shadow-[0_0_0_3px_rgb(201_154_59/0.25)]">
            <SearchIcon size={18} className="flex-none text-gold" />
            <input ref={input} value={q} onChange={e => setQ(e.target.value)} onKeyDown={onInputKey} role="combobox" aria-expanded="true" aria-controls={listId} aria-activedescendant={activeId} aria-autocomplete="list" aria-describedby={`${uid}-help`} aria-label={t('searchInputLabel')} placeholder={t('searchPlaceholder')} enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent py-3 text-base text-pearl outline-none placeholder:text-pearl/40" />
            {q && <button onClick={() => { setQ(''); input.current?.focus() }} aria-label={t('searchClear')} className="grid size-11 flex-none place-items-center rounded-full text-pearl/70 hover:text-gold-hi"><X size={16} /></button>}
          </div>
          <button onClick={onClose} aria-label={t('searchClose')} className="grid size-11 flex-none place-items-center rounded-full border border-pearl/25 hover:border-gold-hi hover:text-gold-hi"><X size={18} /></button>
        </div>
        <p id={`${uid}-help`} className="sr-only">{t('searchHelp')}</p>
        <div id={listId} role="listbox" aria-label={t('groupBrowse')} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
            {noResults && <NoResults query={q.trim()} />}
            {rendered.filter(sec => !sec.row).map(sec => <Group key={sec.key} sec={sec} activeId={activeId} onClearRecent={() => { clearRecent(); setRecent([]) }} clearLabel={t('clearRecent')} />)}
          </div>
          {rendered.filter(sec => sec.row).map(sec => <div key={sec.key} className="flex-none border-t border-pearl/10 p-2 pb-6 md:pb-2"><Group sec={sec} activeId={activeId} onClearRecent={() => {}} clearLabel="" /></div>)}
        </div>
      </div>
    </div>
  )
}

type Rendered = { key: string; title: string; titleId: string; row?: boolean; nodes: { id: string; it: { node: (id: string, on: boolean) => React.ReactNode } }[] }
function Group({ sec, activeId, onClearRecent, clearLabel }: { sec: Rendered; activeId?: string; onClearRecent: () => void; clearLabel: string }) {
  return (
    <div role="group" aria-labelledby={sec.titleId} className="mt-1">
      <div className="flex items-center justify-between px-3 pb-1 pt-2">
        <p id={sec.titleId} className="text-sm font-semibold uppercase tracking-wider text-gold">{sec.title}</p>
        {sec.key === 'recent' && <button onClick={onClearRecent} className="min-h-11 px-2 text-sm text-pearl/70 underline-offset-2 hover:text-gold-hi hover:underline">{clearLabel}</button>}
      </div>
      <div className={sec.row ? 'scrollbar-none flex gap-2 overflow-x-auto px-1 pb-1' : sec.key === 'popular' || sec.key === 'recent' ? 'grid sm:grid-cols-2' : 'grid'}>
        {sec.nodes.map(({ id, it }) => <div key={id} className={sec.row ? 'flex-none' : ''}>{it.node(id, id === activeId)}</div>)}
      </div>
    </div>
  )
}
