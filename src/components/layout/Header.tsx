import { useState } from 'react'
import { Bookmark, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { business } from '../../data/business'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'
import type { Target } from '../../lib/search'
import { SearchControl } from '../search/Search'

export function Header({ onSearchApply }: { onSearchApply: (t: Target) => void }) {
  const [open, setOpen] = useState(false)
  const { t, lang, setLang } = useI18n()
  const list = useEnquiryList()
  const links = [
    [t('navCollections'), '#collections'], [t('navCatalogue'), '#catalogue'], [t('navEstimate'), '#estimate'], [t('navAbout'), '#about'], [t('navVisit'), '#visit'], [t('navContact'), '#contact'],
  ] as const
  return (
    <header className="fixed inset-x-0 top-[var(--strip-h,0px)] z-50 border-b border-gold/20 bg-velvet-deep/90 backdrop-blur-xl">
      <div className="shell flex h-[72px] items-center justify-between gap-3">
        <a href="#home" className="flex min-w-0 items-center gap-3" aria-label={`${business.name} home`}>
          <img src="/logo-mark.png" alt="" width={44} height={44} className="size-11 flex-none rounded-full" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-[15px] sm:text-lg">{business.name}</span>
            <span className="block truncate text-xs text-gold">{business.subtitle}</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {links.map(([label, href]) => <a key={href} href={href} className="py-2 text-sm text-pearl/75 transition hover:text-gold-hi">{label}</a>)}
        </nav>
        <div className="flex flex-none items-center gap-2">
          <SearchControl onApply={onSearchApply} />
          <button onClick={() => setLang(lang === 'en' ? 'te' : 'en')} aria-label={t('langAria')} className="min-h-10 rounded-full border border-gold/40 px-3.5 text-sm text-gold-hi transition hover:bg-gold hover:text-velvet">{t('lang')}</button>
          <button onClick={() => list.setOpen(true)} aria-label={t('listOpen')} className="relative grid size-10 place-items-center rounded-full border border-gold/40 text-gold-hi transition hover:bg-gold hover:text-velvet">
            <Bookmark size={18} />
            {list.ids.length > 0 && <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-gold-hi px-1 text-[11px] font-bold text-velvet">{list.ids.length}</span>}
          </button>
          <button className="grid size-10 place-items-center rounded-full border border-gold/40 text-gold-hi xl:hidden" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t('menuClose') : t('menuOpen')}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-gold/15 bg-velvet-deep xl:hidden">
            <div className="shell flex flex-col py-2">
              {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-pearl/10 py-4 text-base text-pearl/85">{label}</a>)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
