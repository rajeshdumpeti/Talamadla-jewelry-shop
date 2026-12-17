import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { business, phoneHref } from '../../data/business'
import { useI18n } from '../../i18n'
import { Link } from '../ui/Link'
import { HeroShowcase } from './HeroShowcase'

export function Hero() {
  const { t } = useI18n()
  const reduced = useReducedMotion()
  return (
    <section id="home" className="relative overflow-hidden pt-[calc(72px+var(--strip-h,0px))]">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 size-[640px] max-w-full rounded-full bg-wine-soft/50 blur-3xl" />
      <div className="shell relative grid grid-cols-1 items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm text-gold-hi"><MapPin size={16} className="flex-none" />{t('heroPlace')}</p>
          <motion.h1 initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }} className="text-[clamp(2.3rem,5.6vw,4.55rem)]">{t('heroTitle')}</motion.h1>
          <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.45 }} className="mt-6 max-w-[34rem] text-lg leading-8 text-pearl/75">{t('heroSub')}</motion.p>
          <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className="btn btn-gold" to="/catalogue">{t('heroCta')}<ArrowRight size={17} /></Link>
            <a className="btn btn-line" href={phoneHref}><Phone size={17} />{t('heroCall')}</a>
          </motion.div>
          <p className="mt-8 font-serif text-lg italic text-pearl/55">{business.tagline}</p>
        </div>
        <HeroShowcase />
      </div>
    </section>
  )
}
