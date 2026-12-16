import { useCallback, useEffect, useState } from 'react'
import type { Category } from './data/catalogue'
import { EMPTY_FILTER, filterToHash, hashToFilter, type CatalogueFilter, type Target } from './lib/search'
import { scrollToId } from './lib/nav'
import { useI18n } from './i18n'
import { RateStrip } from './components/layout/RateStrip'
import { Header } from './components/layout/Header'
import { MobileBar } from './components/layout/MobileBar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Collections } from './components/sections/Collections'
import { NumberLookup } from './components/search/NumberLookup'
import { HomeRows } from './components/sections/HomeRows'
import { Catalogue } from './components/catalogue/Catalogue'
import { Estimate } from './components/sections/Estimate'
import { EnquiryForm } from './components/sections/EnquiryForm'
import { About } from './components/sections/About'
import { Visit } from './components/sections/Visit'
import { Faq } from './components/sections/Faq'
import { EnquiryDrawer } from './components/enquiry/EnquiryDrawer'

export default function App() {
  const [filter, setFilter] = useState<CatalogueFilter>(EMPTY_FILTER)
  const { t } = useI18n()

  /** Single place that changes the catalogue filter, keeps the URL hash in step, and optionally scrolls to it. */
  const commit = useCallback((next: CatalogueFilter, scroll: boolean) => {
    setFilter(next)
    const hash = filterToHash(next)
    if (next.category || next.occasion || next.query) history.replaceState(null, '', hash)
    else if (location.hash.startsWith('#catalogue?')) history.replaceState(null, '', '#catalogue')
    if (scroll) scrollToId('catalogue')
  }, [])
  const selectCategory = useCallback((c: Category) => commit({ category: c === 'All' ? null : c, occasion: null, query: '' }, false), [commit])
  const applyTarget = useCallback((tg: Target) => {
    if (tg.kind === 'category') commit({ category: tg.category, occasion: null, query: '' }, true)
    else if (tg.kind === 'occasion') commit({ category: null, occasion: tg.occasion, query: '' }, true)
    else commit({ category: null, occasion: null, query: tg.query }, true)
  }, [commit])

  // Shared links such as /#catalogue?q=jhumka
  useEffect(() => {
    const read = () => { const f = hashToFilter(location.hash); if (f) { setFilter(f); scrollToId('catalogue') } }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  return (
    <>
      <a href="#main" className="fixed left-4 top-[-5rem] z-[100] rounded bg-gold px-4 py-3 text-velvet transition-[top] focus:top-4">{t('skip')}</a>
      <RateStrip />
      <Header onSearchApply={applyTarget} />
      <main id="main">
        <Hero />
        <div className="border-y border-gold/20 bg-wine/40 py-6"><div className="shell"><NumberLookup /></div></div>
        <Collections onSelect={selectCategory} />
        <HomeRows onOccasion={o => applyTarget({ kind: 'occasion', occasion: o })} />
        <Catalogue active={filter.category ?? 'All'} filter={filter} onSelect={selectCategory} />
        <Estimate />
        <EnquiryForm />
        <About />
        <Visit />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
      <EnquiryDrawer />
    </>
  )
}
