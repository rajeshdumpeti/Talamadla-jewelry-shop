import { ArrowRight } from 'lucide-react'
import { collectionCards } from '../../data/catalogue'
import { useI18n } from '../../i18n'
import { catalogueUrl } from '../../lib/router'
import { Link } from '../ui/Link'
import { SectionHead } from '../ui/SectionHead'

export function Collections() {
  const { t, label, lang } = useI18n()
  return (
    <section className="band" aria-labelledby="collections-title">
      <div className="shell"><SectionHead id="collections-title" title={t('collectionsTitle')} body={t('collectionsBody')} /></div>
      <ul className="scrollbar-none mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-[max(1rem,calc((100vw-1200px)/2))]" style={{ scrollPaddingInline: 'max(1rem, calc((100vw - 1200px) / 2))' }}>
        {collectionCards.map(card => (
          <li key={card.slug} className="w-[62vw] max-w-[270px] flex-none snap-start sm:w-[250px]">
            <Link to={catalogueUrl({ category: card.slug })} className="group block w-full text-left" aria-label={`${label(card.title)}, ${card.count} ${t('designsCount')}`} draggable={false}>
              <div className="arch relative aspect-[3/4] overflow-hidden bg-wine ring-1 ring-gold/30 transition group-hover:ring-gold-hi">
                <img src={card.image} alt="" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-velvet-deep/80 via-transparent to-transparent" />
              </div>
              <p className="mt-4 font-serif text-xl">{label(card.title)}</p>
              {lang === 'en' && <p className="mt-1 text-sm leading-6 text-pearl/60">{card.description}</p>}
              <span className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm text-gold-hi">{card.count} {t('designsCount')}<ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
