import { CalendarClock, Clock3, MapPin, MessageCircle, Phone } from 'lucide-react'
import { bookVisitWhatsappHref, business, generalWhatsappHref, phoneHref } from '../../data/business'
import { useI18n } from '../../i18n'
import { Link } from '../ui/Link'

export function Footer() {
  const { t } = useI18n()
  const links = [[t('navCollections'), '/#collections'], [t('navCatalogue'), '/catalogue'], [t('navAbout'), '/#about'], [t('navVisit'), '/#visit']] as const
  const head = 'font-serif text-lg text-gold-hi'
  return (
    <footer id="contact" className="border-t border-gold/25 bg-velvet-deep pt-14 md:pt-16">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1fr] lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="inline-flex max-w-full flex-col items-center text-center">
            <img src="/logo-emblem.webp" alt="" width={108} height={72} loading="lazy" decoding="async" className="mb-3 h-[72px] w-auto" />
            <p className="brand-name text-3xl leading-[1.1] sm:text-4xl">Talamadla<br />Venkaiah &amp; Sons</p>
            <p className="brand-sub mt-2 text-xs sm:text-sm">Jewelry Works</p>
            <div aria-hidden className="my-3 h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="brand-tagline max-w-xs text-lg leading-snug sm:text-xl">{business.tagline}</p>
          </div>
          <p className="mt-5 text-sm text-pearl/70">{t('proprietor')}: <span className="text-pearl">{business.proprietor}</span></p>
        </div>
        <nav aria-label={t('footerLinks')}>
          <p className={head}>{t('footerLinks')}</p>
          <ul className="mt-2 grid">{links.map(([l, h]) => <li key={h}><Link className="inline-flex min-h-11 items-center text-base text-pearl/80 hover:text-gold-hi" to={h}>{l}</Link></li>)}</ul>
        </nav>
        <div>
          <p className={head}>{t('footerAddress')}</p>
          <p className="mt-4 flex gap-3 text-base leading-7 text-pearl/80"><MapPin size={18} className="mt-1 flex-none text-gold" />{business.address}</p>
          <div className="mt-4 flex gap-3 text-base leading-7 text-pearl/80"><Clock3 size={18} className="mt-1 flex-none text-gold" />
            <dl>{business.hours.map(h => <div key={h.days}><dt className="text-pearl">{h.days}</dt><dd className="text-pearl/70">{h.time}</dd></div>)}</dl>
          </div>
        </div>
        <div>
          <p className={head}>{t('navContact')}</p>
          <div className="mt-4 flex flex-col gap-3">
            <a className="btn btn-gold w-full" href={phoneHref}><Phone size={17} />{t('callNow')}</a>
            <a className="btn btn-line w-full" href={generalWhatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />{t('whatsappUs')}</a>
            <a className="btn btn-line-gold w-full" href={bookVisitWhatsappHref} target="_blank" rel="noopener noreferrer"><CalendarClock size={17} />{t('bookVisit')}</a>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-pearl/10 py-6 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-6">
        <p className="shell text-sm text-pearl/60">© {new Date().getFullYear()} {business.name}. {t('rights')}</p>
      </div>
    </footer>
  )
}
