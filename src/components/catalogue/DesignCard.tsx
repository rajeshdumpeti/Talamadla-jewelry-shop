import { useState } from 'react'
import { Bookmark, BookmarkCheck, Expand, MessageCircle } from 'lucide-react'
import type { CatalogueItem } from '../../data/catalogue'
import { createDesignAnchorId, createWhatsAppEnquiryUrl } from '../../lib/catalogueEnquiry'
import { designUrl } from '../../lib/router'
import { cn } from '../../lib/utils'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'
import { DesignNo } from '../ui/DesignNo'
import { Link } from '../ui/Link'

/** One design in the grid. The picture is lazy-loaded and fades in over its average colour. */
export function DesignCard({ item, q, priority = false }: { item: CatalogueItem; q: string; priority?: boolean }) {
  const { t, label } = useI18n()
  const list = useEnquiryList()
  const [loaded, setLoaded] = useState(false)
  const saved = list.has(item.id)
  const aria = `${t('viewLarge')}: ${t('noLabel')} ${item.no}, ${label(item.category)}`
  return (
    <article id={createDesignAnchorId(item)} className="group scroll-mt-40 [contain-intrinsic-size:auto_420px] [content-visibility:auto]">
      <div className="relative">
        <Link to={designUrl(item.no, q)} modal noScroll aria-label={aria} className="arch relative block aspect-[4/5] w-full overflow-hidden ring-1 ring-gold/25 transition group-hover:ring-gold-hi" style={{ backgroundColor: item.color }}>
          <img
            src={item.image} alt={item.alt} width={item.w} height={item.h}
            loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async"
            onLoad={() => setLoaded(true)} ref={el => { if (el?.complete) setLoaded(true) }}
            className={cn('size-full transition duration-500 group-hover:scale-105', item.sheet ? 'object-contain' : 'object-cover', loaded ? 'opacity-100' : 'opacity-0')}
          />
          <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-velvet-deep/80 px-3 py-1.5 text-xs opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-within:opacity-100"><Expand size={13} />{t('viewLarge')}</span>
        </Link>
        <button onClick={() => list.toggle(item.id)} aria-pressed={saved} aria-label={`${saved ? t('savedAria') : t('saveAria')}: ${t('noLabel')} ${item.no}`} className={cn('absolute right-2 top-[14%] grid size-11 cursor-pointer place-items-center rounded-full border backdrop-blur transition', saved ? 'border-gold-hi bg-gold-hi text-velvet' : 'border-pearl/40 bg-velvet-deep/60 text-pearl hover:border-gold-hi hover:text-gold-hi')}>
          {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
        </button>
        {item.sheet && <span className="absolute left-3 top-[14%] rounded-full bg-velvet-deep/80 px-2.5 py-0.5 text-sm text-gold-hi backdrop-blur">{t('sheetBadge')}</span>}
      </div>
      <div className="mt-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 text-lg leading-snug [overflow-wrap:anywhere] sm:text-xl">{label(item.category)}</h3>
          <DesignNo no={item.no} size="sm" className="flex-none border max-sm:px-2 max-sm:text-sm" />
        </div>
        <a href={createWhatsAppEnquiryUrl(item)} target="_blank" rel="noopener noreferrer" aria-label={`${t('enquireWa')}: ${t('noLabel')} ${item.no}`} className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-gold/45 px-3 text-base font-semibold text-gold-hi transition hover:bg-gold hover:text-velvet"><MessageCircle size={16} className="hidden sm:block" />{t('enquireWa')}</a>
      </div>
    </article>
  )
}
