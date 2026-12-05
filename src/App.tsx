import { useState } from 'react'
import type { Category } from './data/catalogue'
import { useI18n } from './i18n'
import { Header } from './components/layout/Header'
import { MobileBar } from './components/layout/MobileBar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Collections } from './components/sections/Collections'
import { Catalogue } from './components/catalogue/Catalogue'
import { Estimate } from './components/sections/Estimate'
import { EnquiryForm } from './components/sections/EnquiryForm'
import { About } from './components/sections/About'
import { Visit } from './components/sections/Visit'
import { Faq } from './components/sections/Faq'
import { EnquiryDrawer } from './components/enquiry/EnquiryDrawer'

export default function App() {
  const [category, setCategory] = useState<Category>('All')
  const { t } = useI18n()
  return (
    <>
      <a href="#main" className="fixed left-4 top-[-5rem] z-[100] rounded bg-gold px-4 py-3 text-velvet transition-[top] focus:top-4">{t('skip')}</a>
      <Header />
      <main id="main">
        <Hero />
        <Collections onSelect={setCategory} />
        <Catalogue active={category} onSelect={setCategory} />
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
