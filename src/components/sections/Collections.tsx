import { ArrowRight } from 'lucide-react'
import { collectionCards, type Category } from '../../data/catalogue'
import { useI18n } from '../../i18n'
import { SectionHead } from '../ui/SectionHead'

export function Collections({ onSelect }: { onSelect: (c: Category) => void }) {
  const { t, label, lang } = useI18n()
  const pick = (c: Category) => {
    onSelect(c)
    requestAnimationFrame(() => document.getElementById('catalogue')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))
  }
  return (
    <section id="collections" className="band" aria-labelledby="collections-title">
      <div className="shell"><SectionHead id="collections-title" title={t('collectionsTitle')} body={t('collectionsBody')} /></div>
      <ul className="scrollbar-none mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-[max(1rem,calc((100vw-1200px)/2))]" style={{ scrollPaddingInline: '1rem' }}>
        {collectionCards.map(card => (
          <li key={card.title} className="w-[62vw] max-w-[270px] flex-none snap-start sm:w-[250px]">
            <button onClick={() => pick(card.title)} className="group block w-full cursor-pointer text-left" aria-label={`${label(card.title)}. ${t('viewDesigns')}`}>
              <div className="arch relative aspect-[3/4] overflow-hidden bg-wine ring-1 ring-gold/30 transition group-hover:ring-gold-hi">
                <img src={card.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" style={{ objectPosition: card.position }} />
                <div className="absolute inset-0 bg-gradient-to-t from-velvet-deep/80 via-transparent to-transparent" />
              </div>
              <p className="mt-4 font-serif text-xl">{label(card.title)}</p>
              {lang === 'en' && <p className="mt-1 text-base leading-6 text-pearl/60">{card.description}</p>}
              <span className="mt-2 inline-flex items-center gap-1.5 text-base text-gold-hi">{t('viewDesigns')}<ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
