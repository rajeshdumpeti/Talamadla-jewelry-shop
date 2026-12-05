import { useState } from 'react'
import { ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import { business } from '../../data/business'
import { useI18n } from '../../i18n'
import { SectionHead } from '../ui/SectionHead'

export function Visit() {
  const { t } = useI18n()
  const [map, setMap] = useState(false)
  return (
    <section id="visit" className="band border-y border-gold/20 bg-velvet-deep" aria-labelledby="visit-title">
      <div className="shell">
        <SectionHead id="visit-title" title={t('visitTitle')} body={t('visitBody')} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="flex gap-3 leading-7 text-pearl/80"><MapPin className="mt-1 flex-none text-gold" size={20} />{business.address}</p>
            <div className="mt-6 flex gap-3"><Clock3 className="mt-1 flex-none text-gold" size={20} />
              <div><p className="font-serif text-lg">{t('hours')}</p>
                <dl className="mt-2 space-y-1 text-pearl/75">{business.hours.map(h => <div key={h.days} className="flex flex-wrap gap-x-3"><dt className="min-w-44">{h.days}</dt><dd>{h.time}</dd></div>)}</dl>
              </div>
            </div>
            <a className="btn btn-gold mt-8" href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer">{t('directions')}<ArrowUpRight size={17} /></a>
          </div>
          <div className="arch-soft relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/30 bg-wine/50">
            {map ? (
              <iframe title={business.name} src={business.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" allowFullScreen />
            ) : (
              <button onClick={() => setMap(true)} className="absolute inset-0 grid cursor-pointer place-items-center text-center transition hover:bg-wine/40">
                <span><span className="mx-auto grid size-16 place-items-center rounded-full border border-gold/60 text-gold-hi"><MapPin size={28} /></span><span className="mt-4 block font-serif text-xl">{t('loadMap')}</span><span className="mt-1 block text-sm text-pearl/55">{t('mapNote')}</span></span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
