import { ArrowDown, MapPin, Phone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { business, phoneHref } from '../../data/business'
import { heroImage } from '../../data/catalogue'
import { useI18n } from '../../i18n'
import { Link } from '../ui/Link'

export function Hero() {
  const { t } = useI18n()
  const reduced = useReducedMotion()
  return (
    <section id="home" className="relative overflow-hidden pt-[calc(72px+var(--strip-h,0px))]">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-[640px] rounded-full bg-wine-soft/60 blur-3xl" />
      <div className="shell relative grid items-center gap-10 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-14 md:py-20">
        <div className="order-2 md:order-1">
          <p className="mb-5 flex items-center gap-2 text-sm text-gold-hi"><MapPin size={16} />{t('heroPlace')}</p>
          <motion.h1 initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease: [0.2, 0.7, 0.2, 1] }} className="text-[clamp(2.28rem,5.6vw,4.55rem)]">{t('heroTitle')}</motion.h1>
          <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.85 }} className="mt-6 max-w-[34rem] text-lg leading-8 text-pearl/75">{t('heroSub')}</motion.p>
          <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.05 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link className="btn btn-gold" to="/catalogue">{t('heroCta')}<ArrowDown size={17} /></Link>
            <a className="btn btn-line" href={phoneHref}><Phone size={17} />{t('heroCall')}</a>
          </motion.div>
          <p className="mt-8 font-serif text-lg italic text-pearl/55">{business.tagline}</p>
        </div>
        <div className="order-1 mx-auto w-full max-w-[270px] sm:max-w-[460px] md:order-2">
          <div className="relative">
            <div aria-hidden className="arch absolute -inset-3 border border-gold/50" />
            <div aria-hidden className="arch absolute -inset-6 hidden border border-gold/20 sm:block" />
            <motion.div initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.3, ease: [0.65, 0, 0.2, 1] }} className="arch sheen relative aspect-[4/5] overflow-hidden bg-wine">
              <img src={heroImage} alt="Temple-inspired gold necklace and jhumka earrings on burgundy silk" width={1536} height={1024} fetchPriority="high" className="h-full w-full object-cover" style={{ objectPosition: '72% center' }} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
