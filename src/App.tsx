import { lazy, Suspense, useCallback, useEffect } from 'react'
import { useI18n } from './i18n'
import { slugOf } from './data/catalogue'
import type { Target } from './lib/search'
import { catalogueUrl, migrateLegacyHash, navigate, scrollToHash, useRoute } from './lib/router'
import { RateStrip } from './components/layout/RateStrip'
import { Header } from './components/layout/Header'
import { MobileBar } from './components/layout/MobileBar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Collections } from './components/sections/Collections'
import { HomeRows } from './components/sections/HomeRows'
import { EnquiryForm } from './components/sections/EnquiryForm'
import { About } from './components/sections/About'
import { Visit } from './components/sections/Visit'
import { Faq } from './components/sections/Faq'
import { NewYearOffer } from './offer/OfferBar'
import { LazyMount } from './components/ui/LazyMount'
import { EnquiryDrawer } from './components/enquiry/EnquiryDrawer'

// The catalogue is its own page, loaded only when someone opens it, so the home page stays light.
const CataloguePage = lazy(() => import('./pages/CataloguePage'))

export default function App() {
  const { t } = useI18n()
  const route = useRoute()

  const applyTarget = useCallback((tg: Target) => {
    if (tg.kind === 'category') navigate(catalogueUrl({ category: slugOf(tg.category) }))
    else navigate(catalogueUrl({ q: tg.query }))
  }, [])

  // Old links (#design-112, #catalogue?q=ring) and links with a section (/#about) on first load.
  useEffect(() => {
    migrateLegacyHash()
    if (location.hash) scrollToHash(location.hash)
  }, [])


  return (
    <>
      <a href="#main" className="fixed left-4 top-[-5rem] z-[100] rounded bg-gold px-4 py-3 text-velvet transition-[top] focus:top-4">{t('skip')}</a>
      <NewYearOffer />
      <RateStrip />
      <Header onSearchApply={applyTarget} />
      <main id="main">
        {route.name === 'home' ? (
          <>
            <Hero />
            <LazyMount id="collections" minHeight={820}><Collections /></LazyMount>
            <LazyMount minHeight={900}><HomeRows /></LazyMount>
            <EnquiryForm />
            <About />
            <Visit />
            <Faq />
          </>
        ) : (
          <Suspense fallback={<div className="min-h-svh bg-velvet-deep" aria-hidden />}>
            <CataloguePage route={route} />
          </Suspense>
        )}
      </main>
      <Footer />
      <MobileBar />
      <EnquiryDrawer />
    </>
  )
}
