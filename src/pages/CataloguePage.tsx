import { useEffect, useMemo, useRef, useState } from 'react'
import { Camera } from 'lucide-react'
import { DesignViewer } from '../components/catalogue/DesignViewer'
import { DesignCard } from '../components/catalogue/DesignCard'
import { NoResults } from '../components/search/NoResults'
import { NumberLookup } from '../components/search/NumberLookup'
import { Link } from '../components/ui/Link'
import { byNo, catalogue, categoryBySlug, categoryList, type CatalogueItem } from '../data/catalogue'
import { openWhatsApp, sendPhotoMessage } from '../data/business'
import { PhotoPicker } from '../components/enquiry/PhotoPicker'
import { usePhotos } from '../lib/photos'
import { useI18n } from '../i18n'
import { useEnquiryList } from '../state/enquiryList'
import { searchDesigns } from '../lib/search'
import { catalogueUrl, closeViewer, designUrl, navigate, type CatalogueRoute } from '../lib/router'
import { cn } from '../lib/utils'

const PAGE = 24
const TITLE = 'Talamadla Venkaiah & Sons | Gold and Silver Jewellery, Kamareddy'

/** "All" mixes the categories (one from each in turn) so the first screen shows variety. */
function interleave(items: CatalogueItem[]): CatalogueItem[] {
  const groups = categoryList.map(c => items.filter(i => i.categorySlug === c.slug))
  const out: CatalogueItem[] = []
  for (let i = 0; groups.some(g => i < g.length); i++) for (const g of groups) if (i < g.length) out.push(g[i])
  return out
}

export default function CataloguePage({ route }: { route: CatalogueRoute }) {
  const { t, label } = useI18n()
  const saved = useEnquiryList()
  const category = route.category ? categoryBySlug(route.category) ?? null : null
  const q = route.q
  const [visible, setVisible] = useState(PAGE)
  const photos = usePhotos()
  const sentinel = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLElement>(null)
  const firstRun = useRef(true)

  const items = useMemo(() => {
    if (q) return searchDesigns(q).map(r => r.item).filter(i => !category || i.categorySlug === category.slug)
    if (category) return catalogue.filter(i => i.categorySlug === category.slug)
    return interleave(catalogue)
  }, [q, category])

  useEffect(() => { setVisible(PAGE) }, [q, category?.slug])

  // The page title follows the tab, so shared links and the browser tab make sense.
  useEffect(() => {
    document.title = `${category ? label(category.en) : t('catalogueSeoTitle')} | Talamadla Venkaiah & Sons`
    return () => { document.title = TITLE }
  }, [category, label, t])

  // Keep the active tab in view, and move to the top of the grid when the tab changes.
  useEffect(() => {
    tabs.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
    if (firstRun.current) { firstRun.current = false; return }
    const top = (document.getElementById('catalogue-grid')?.getBoundingClientRect().top ?? 0) + window.scrollY - 150
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'auto' })
  }, [category?.slug, q])

  // Load more as the visitor nears the end of the grid. There is a button too.
  const hasMore = visible < items.length
  useEffect(() => {
    const el = sentinel.current
    if (!el || !hasMore) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(v => v + PAGE) }, { rootMargin: '900px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [hasMore, visible])

  const open = route.no !== null ? byNo.get(route.no) ?? null : null
  const listUrl = catalogueUrl({ category: route.category, q })

  // Make the address canonical, for example /catalogue/117 becomes /catalogue/bridal-jewellery/117.
  useEffect(() => {
    if (route.no === null || !open) return
    const want = designUrl(route.no, q)
    if (location.pathname + location.search !== want) navigate(want, { replace: true, state: history.state, scroll: false })
  }, [route.no, open, q])

  return (
    <div className="min-h-svh bg-velvet-deep pt-[calc(72px+var(--strip-h,0px))]">
      <div className="shell pb-6 pt-10 sm:pt-14">
        <h1 className="text-4xl sm:text-5xl">{category ? label(category.en) : t('catalogueTitle')}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-pearl/70">{category ? category.blurb : t('catalogueBody')}</p>
        <NumberLookup query={q} className="mt-6 max-w-3xl rounded-2xl border border-gold/30 bg-wine/40 p-4 sm:p-5" />
      </div>

      <nav ref={tabs} aria-label={t('categoriesNav')} className="sticky top-[calc(72px+var(--strip-h,0px))] z-30 border-y border-gold/15 bg-velvet-deep/95 backdrop-blur">
        <div className="scrollbar-none shell flex gap-2 overflow-x-auto py-2.5">
          <Link to={catalogueUrl({ q })} aria-current={!category ? 'page' : undefined} className="chip" noScroll>{t('catAll')} <span className="opacity-70">{catalogue.length}</span></Link>
          {categoryList.map(c => (
            <Link key={c.slug} to={catalogueUrl({ category: c.slug, q })} aria-current={category?.slug === c.slug ? 'page' : undefined} className="chip" noScroll>
              {label(c.en)} <span className="opacity-70">{catalogue.filter(i => i.categorySlug === c.slug).length}</span>
            </Link>
          ))}
        </div>
      </nav>

      <div id="catalogue-results" className="shell scroll-mt-12 pb-16 pt-6">
        {q && (
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-gold/40 px-3.5 py-1.5 text-sm text-gold-hi">{t('resultsFor')} “{q}”</span>
            <button className="min-h-11 px-1 text-base text-pearl/80 underline underline-offset-4 hover:text-gold-hi" onClick={() => navigate(catalogueUrl({ category: route.category }), { scroll: false })}>{t('clearFilter')}</button>
          </div>
        )}
        <p id="catalogue-grid" className="text-base text-pearl/65" aria-live="polite">{t('showingOf')} {Math.min(visible, items.length)} {t('ofWord')} {items.length} {items.length === 1 ? t('design') : t('designs')}</p>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-gold/25 p-6 text-center sm:p-10">{q ? <NoResults query={q} /> : <p className="text-pearl/70">{t('noResults')}</p>}</div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-3 xl:grid-cols-4">
            {items.slice(0, visible).map((item, i) => <DesignCard key={item.no} item={item} q={q} priority={i < 4} />)}
          </div>
        )}

        {hasMore && (
          <div ref={sentinel} className="mt-10 text-center">
            <button className="btn btn-line-gold" onClick={() => setVisible(v => v + PAGE)}>{t('showMore')} ({items.length - visible})</button>
          </div>
        )}

        <section className={cn('mt-16 rounded-3xl border border-gold/30 bg-wine/40 p-6 text-center sm:p-10', items.length === 0 && 'hidden')} aria-labelledby="send-photo">
          <h2 id="send-photo" className="text-3xl">{t('sendPhotoTitle')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-8 text-pearl/75">{t('sendPhotoBody')}</p>
          <PhotoPicker state={photos} center className="mt-6" />
          <button type="button" disabled={photos.uploading} onClick={() => openWhatsApp(sendPhotoMessage(photos.link))} className="btn btn-gold mt-6 disabled:cursor-wait disabled:opacity-60"><Camera size={18} />{photos.uploading ? t('photoUploading') : t('sendPhotoBtn')}</button>
        </section>
      </div>

      <DesignViewer item={open} items={items} onClose={() => { const fromList = (history.state as { fromList?: boolean } | null)?.fromList; closeViewer(listUrl); if (fromList) saved.setOpen(true) }} onNavigate={no => navigate(designUrl(no, q), { replace: true, state: history.state, scroll: false })} />
    </div>
  )
}
