import { useState } from 'react'
import { Bookmark, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { business } from '../../data/business'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'
import type { Target } from '../../lib/search'
import { SearchControl } from '../search/Search'
import { Link } from '../ui/Link'
import { useRoute } from '../../lib/router'

export function Header({ onSearchApply }: { onSearchApply: (t: Target) => void }) {
  const [open, setOpen] = useState(false)
  const { t, lang, setLang } = useI18n()
  const list = useEnquiryList()
  const route = useRoute()
  const links = [
    [t('navCollections'), '/#collections'], [t('navCatalogue'), '/catalogue'], [t('navAbout'), '/#about'], [t('navVisit'), '/#visit'], [t('navContact'), '#contact'],
  ] as const
  return (
    <header className="fixed inset-x-0 top-[var(--strip-h,0px)] z-50 border-b border-gold/20 bg-velvet-deep/90 backdrop-blur-xl">
      <div className="shell flex h-[72px] items-center justify-between gap-2 sm:gap-3">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label={`${business.name} home`}>
          <img src="/logo-mark.webp" alt="" width={40} height={40} className="size-10 flex-none rounded-lg sm:hidden" />
          <img src="/logo-emblem.webp" alt="" width={92} height={45} className="hidden h-11 w-auto flex-none sm:block" />
          <span className="min-w-0 leading-tight">
            <span className="line-clamp-2 font-serif text-[13px] leading-[1.15] sm:text-lg sm:leading-tight">{business.name}</span>
            <span className="block truncate text-xs text-gold sm:text-sm">{business.subtitle}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {links.map(([label, href]) => <Link key={href} to={href} aria-current={href === '/catalogue' && route.name === 'catalogue' ? 'page' : undefined} className="py-3 text-base text-pearl/80 transition hover:text-gold-hi aria-[current=page]:text-gold-hi">{label}</Link>)}
        </nav>
        <div className="flex flex-none items-center gap-1 sm:gap-2">
          <SearchControl onApply={onSearchApply} />
          <button onClick={() => setLang(lang === 'en' ? 'te' : 'en')} aria-label={t('langAria')} className="grid size-9 place-items-center rounded-full border border-gold/40 text-sm sm:size-auto sm:min-h-11 sm:min-w-11 sm:px-3 sm:text-base text-gold-hi transition hover:bg-gold hover:text-velvet"><span className="sm:hidden">{t('langShort')}</span><span className="hidden sm:inline">{t('lang')}</span></button>
          <button onClick={() => list.setOpen(true)} aria-label={t('listOpen')} className="relative grid size-9 place-items-center sm:size-11 rounded-full border border-gold/40 text-gold-hi transition hover:bg-gold hover:text-velvet">
            <Bookmark size={18} />
            {list.ids.length > 0 && <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-gold-hi px-1 text-[11px] font-bold text-velvet">{list.ids.length}</span>}
          </button>
          <button className="grid size-9 place-items-center rounded-full border border-gold/40 text-gold-hi sm:size-11 xl:hidden" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t('menuClose') : t('menuOpen')}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-gold/15 bg-velvet-deep xl:hidden">
            <div className="shell flex flex-col py-2">
              {links.map(([label, href]) => <Link key={href} to={href} onClick={() => setOpen(false)} className="border-b border-pearl/10 py-4 text-base text-pearl/85">{label}</Link>)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
