import { CalendarClock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { bookVisitWhatsappHref, business, generalWhatsappHref, phoneHref } from '../../data/business'
import { useI18n } from '../../i18n'
import { Link } from '../ui/Link'

export function Footer() {
  const { t } = useI18n()
  const links = [[t('navCollections'), '/#collections'], [t('navCatalogue'), '/catalogue'], [t('navAbout'), '/#about'], [t('navVisit'), '/#visit']] as const
  return (
    <footer id="contact" className="border-t border-gold/25 bg-velvet-deep pb-24 pt-16 md:pb-10">
      <div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/logo-mark.png" alt="" width={72} height={72} loading="lazy" decoding="async" className="mb-4 size-[72px] rounded-full" />
          <p className="font-serif text-3xl">{business.name}</p>
          <p className="mt-1 text-sm text-gold">{business.subtitle}</p>
          <p className="mt-5 max-w-sm font-serif text-lg italic text-pearl/70">{business.tagline}</p>
          <p className="mt-6 text-sm text-pearl/70">{t('proprietor')}: <span className="text-pearl">{business.proprietor}</span></p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a className="btn btn-gold" href={phoneHref}><Phone size={17} />{t('callNow')}</a>
            <a className="btn btn-line" href={generalWhatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />{t('whatsappUs')}</a>
          </div>
          <a className="btn btn-line-gold mt-3 w-full sm:w-auto" href={bookVisitWhatsappHref} target="_blank" rel="noopener noreferrer"><CalendarClock size={17} />{t('bookVisit')}</a>
        </div>
        <div>
          <p className="font-serif text-lg text-gold-hi">{t('footerLinks')}</p>
          <ul className="mt-3 grid text-pearl/80">{links.map(([l, h]) => <li key={h}><Link className="inline-flex min-h-11 min-w-11 items-center text-base hover:text-gold-hi" to={h}>{l}</Link></li>)}</ul>
        </div>
        <div>
          <p className="font-serif text-lg text-gold-hi">{t('footerAddress')}</p>
          <p className="mt-4 flex gap-3 text-base leading-7 text-pearl/80"><MapPin size={18} className="mt-0.5 flex-none text-gold" />{business.address}</p>
        </div>
      </div>
      <div className="shell mt-12 border-t border-pearl/10 pt-6 text-xs text-pearl/60 text-sm">© {new Date().getFullYear()} {business.name}. {t('rights')}</div>
    </footer>
  )
}
