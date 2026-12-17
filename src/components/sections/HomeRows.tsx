import { ArrowRight } from 'lucide-react'
import { catalogue, featuredItems, newItems, type CatalogueItem } from '../../data/catalogue'
import { useRecentlyViewed } from '../../lib/recentlyViewed'
import { catalogueUrl, designUrl } from '../../lib/router'
import { useI18n } from '../../i18n'
import { Carousel } from '../ui/Carousel'
import { DesignNo } from '../ui/DesignNo'
import { Link } from '../ui/Link'

function DesignTile({ item, badge }: { item: CatalogueItem; badge?: string }) {
  const { t, label } = useI18n()
  return (
    <Link to={designUrl(item.no)} modal noScroll className="group block" aria-label={`${t('viewDesign')}: ${t('noLabel')} ${item.no}, ${label(item.category)}`} draggable={false}>
      <div className="arch relative aspect-[4/5] overflow-hidden ring-1 ring-gold/25 transition group-hover:ring-gold-hi" style={{ backgroundColor: item.color }}>
        <img src={item.image} alt="" width={item.w} height={item.h} loading="lazy" decoding="async" draggable={false} className={`h-full w-full transition duration-700 group-hover:scale-105 ${item.sheet ? 'object-contain' : 'object-cover'}`} />
        {badge && <span className="absolute left-3 top-[16%] rounded-full bg-gold-hi px-2.5 py-0.5 text-sm font-bold uppercase tracking-wide text-velvet">{badge}</span>}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="min-w-0 font-serif text-lg leading-snug [overflow-wrap:anywhere]">{label(item.category)}</p>
        <DesignNo no={item.no} size="sm" className="flex-none border max-sm:px-2 max-sm:text-sm" />
      </div>
    </Link>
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

/** Home page rows between the categories and the rest of the page. */
export function HomeRows() {
  const { t } = useI18n()
  const viewed = useRecentlyViewed()
  const recent = viewed.map(id => catalogue.find(i => i.id === id)).filter((i): i is CatalogueItem => Boolean(i))
  return (
    <div className="border-y border-gold/10 bg-velvet-deep/50">
      {newItems.length > 0 && <Row id="row-new" title={t('newArrivals')} body={t('newArrivalsBody')}><Carousel label={t('newArrivals')}>{newItems.map(i => <DesignTile key={i.no} item={i} badge={t('badgeNew')} />)}</Carousel></Row>}
      {featuredItems.length > 0 && <Row id="row-featured" title={t('featuredTitle')} body={t('featuredBody')}><Carousel label={t('featuredTitle')} autoplayMs={6500}>{featuredItems.map(i => <DesignTile key={i.no} item={i} />)}</Carousel></Row>}
      {recent.length > 0 && <Row id="row-recent" title={t('recentlyViewed')} body={t('recentlyViewedBody')}><Carousel label={t('recentlyViewed')}>{recent.map(i => <DesignTile key={i.no} item={i} />)}</Carousel></Row>}
      <div className="shell pb-12 pt-2 text-center">
        <Link to={catalogueUrl()} className="btn btn-gold min-h-14 px-8 text-base">{t('browseAll')} ({catalogue.length})<ArrowRight size={18} /></Link>
      </div>
    </div>
  )
}
