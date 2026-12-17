import { catalogue, featuredItems, newItems, type CatalogueItem } from '../../data/catalogue'
import { openDesign } from '../../lib/nav'
import { useI18n } from '../../i18n'
import { DesignNo } from '../ui/DesignNo'

// A few of the best photos, mixed across categories. Edit the picks in scripts/catalogue-curation.json.
const pool = (() => {
  const seen = new Set<number>()
  const out: CatalogueItem[] = []
  for (const i of [...featuredItems, ...newItems, ...catalogue.filter(c => !c.sheet)]) {
    if (i.sheet || seen.has(i.no)) continue
    seen.add(i.no); out.push(i)
    if (out.length >= 16) break
  }
  return out
})()
const colA = pool.filter((_, i) => i % 2 === 0)
const colB = pool.filter((_, i) => i % 2 === 1)

function Tile({ item, eager, className }: { item: CatalogueItem; eager?: boolean; className: string }) {
  const { t } = useI18n()
  return (
    <button onClick={() => openDesign(item.no)} aria-label={`${t('noLabel')} ${item.no}`} className={`group relative block flex-none cursor-pointer overflow-hidden rounded-2xl border border-gold/30 ${className}`} style={{ backgroundColor: item.color }}>
      <img src={item.image} alt="" width={240} height={360} loading={eager ? 'eager' : 'lazy'} decoding="async" className="size-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-velvet-deep/90 to-transparent px-2.5 pb-2 pt-8 text-left"><DesignNo no={item.no} size="sm" /></span>
    </button>
  )
}

/** Photos that drift past on their own. Desktop: two columns moving in opposite directions. Phones: one slim row. */
export function HeroShowcase() {
  return (
    <div className="showcase relative min-h-[17rem] min-w-0 sm:min-h-[22rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-0 lg:self-center">
      {/* Desktop: two vertical columns */}
      <div className="showcase-mask hidden h-[min(34rem,72svh)] gap-4 overflow-hidden lg:grid lg:grid-cols-2" aria-label="Featured designs">
        {[[colA, 'showcase-up'], [colB, 'showcase-down']].map(([list, anim], c) => (
          <div key={c} className="min-h-0 overflow-hidden">
            <div className={`showcase-track flex flex-col ${anim as string}`}>
              {[...(list as CatalogueItem[]), ...(list as CatalogueItem[])].map((item, i) => (
                <div key={i} className="pb-4" aria-hidden={i >= (list as CatalogueItem[]).length || undefined}>
                  <Tile item={item} eager={i < 2} className="aspect-[3/4] w-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Phones and tablets: one column on the right, next to the heading */}
      <div className="showcase-mask absolute inset-0 overflow-hidden lg:hidden" aria-label="Featured designs">
        <div className="showcase-track showcase-up flex flex-col">
          {[...colA, ...colA].map((item, i) => (
            <div key={i} className="pb-3" aria-hidden={i >= colA.length || undefined}>
              <Tile item={item} eager={i < 2} className="aspect-[3/4] w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
