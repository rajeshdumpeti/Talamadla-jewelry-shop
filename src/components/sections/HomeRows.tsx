import { ArrowRight } from 'lucide-react'
import { catalogue, occasions, type CatalogueItem, type Occasion } from '../../data/catalogue'
import { occasionImages } from '../../data/categoryImages'
import { createDesignAnchorId } from '../../lib/catalogueEnquiry'
import { useRecentlyViewed } from '../../lib/recentlyViewed'
import { useI18n } from '../../i18n'
import { DesignNo } from '../ui/DesignNo'
import { Carousel } from '../ui/Carousel'

function DesignCard({ item, badge }: { item: CatalogueItem; badge?: string }) {
  const { t, label } = useI18n()
  return (
    <a href={`#${createDesignAnchorId(item)}`} className="group block" aria-label={`${t('viewDesign')}: ${t('noLabel')} ${item.no} ${item.name}`} draggable={false}>
      <div className="arch relative aspect-[4/5] overflow-hidden bg-wine ring-1 ring-gold/25 transition group-hover:ring-gold-hi">
        <img src={item.image} alt="" loading="lazy" decoding="async" draggable={false} style={{ objectPosition: item.imagePosition }} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        {badge && <span className="absolute left-3 top-[16%] rounded-full bg-gold-hi px-2.5 py-0.5 text-sm font-bold uppercase tracking-wide text-velvet">{badge}</span>}
      </div>
      <p className="mt-3 text-sm text-gold">{label(item.category)}</p>
      <div className="mt-1 flex items-start justify-between gap-2">
        <p className="min-w-0 font-serif text-lg leading-snug [overflow-wrap:anywhere]">{item.name}</p>
        <DesignNo no={item.no} size="sm" className="mt-0.5 flex-none border max-sm:px-2 max-sm:text-sm" />
      </div>
    </a>
  )
}

function Row({ id, title, body, children }: { id: string; title: string; body?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="py-10 sm:py-12">
      <div className="shell">
        <h2 id={id} className="text-3xl sm:text-4xl">{title}</h2>
        {body && <p className="mt-2 max-w-xl text-pearl/65">{body}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}

/** Home page rows between the collections and the full catalogue. */
export function HomeRows({ onOccasion }: { onOccasion: (o: Occasion) => void }) {
  const { t, label } = useI18n()
  const viewed = useRecentlyViewed()
  const fresh = catalogue.filter(i => i.isNew)
  const featured = catalogue.filter(i => i.featured)
  const recent = viewed.map(id => catalogue.find(i => i.id === id)).filter((i): i is CatalogueItem => Boolean(i))
  return (
    <div className="border-y border-gold/10 bg-velvet-deep/50">
      {fresh.length > 0 && <Row id="row-new" title={t('newArrivals')} body={t('newArrivalsBody')}><Carousel label={t('newArrivals')}>{fresh.map(i => <DesignCard key={i.id} item={i} badge={t('badgeNew')} />)}</Carousel></Row>}
      {featured.length > 0 && <Row id="row-featured" title={t('featuredTitle')} body={t('featuredBody')}><Carousel label={t('featuredTitle')} autoplayMs={6500}>{featured.map(i => <DesignCard key={i.id} item={i} />)}</Carousel></Row>}
      <Row id="row-occasion" title={t('occasionTitle')} body={t('occasionBody')}>
        <Carousel label={t('occasionTitle')} itemClass="w-[46vw] max-w-[220px] sm:w-[210px]">
          {occasions.map(o => {
            const n = catalogue.filter(i => i.occasions.includes(o)).length
            const img = occasionImages[o]
            return (
              <button key={o} onClick={() => onOccasion(o)} className="group block w-full cursor-pointer text-left" aria-label={`${label(o)}, ${n} ${t('occasionCount')}`}>
                <div className="arch relative aspect-[3/4] overflow-hidden bg-wine ring-1 ring-gold/30 transition group-hover:ring-gold-hi">
                  <img src={img.src} alt="" loading="lazy" decoding="async" draggable={false} style={{ objectPosition: img.position }} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-velvet-deep/85 via-transparent to-transparent" />
                  <p className="absolute inset-x-0 bottom-4 text-center font-serif text-2xl">{label(o)}</p>
                </div>
                <span className="mt-3 flex items-center justify-center gap-1.5 text-sm text-gold-hi">{n} {t('occasionCount')}<ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
              </button>
            )
          })}
        </Carousel>
      </Row>
      {recent.length > 0 && <Row id="row-recent" title={t('recentlyViewed')} body={t('recentlyViewedBody')}><Carousel label={t('recentlyViewed')}>{recent.map(i => <DesignCard key={i.id} item={i} />)}</Carousel></Row>}
    </div>
  )
}
