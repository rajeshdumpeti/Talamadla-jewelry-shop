import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { business, phoneHref } from '../../data/business'
import { useI18n } from '../../i18n'
import { Link } from '../ui/Link'

export function Hero() {
  const { t } = useI18n()
  const reduced = useReducedMotion()
  return (
    <section id="home" className="relative overflow-hidden pt-[calc(72px+var(--strip-h,0px))]">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[640px] max-w-full -translate-x-1/2 rounded-full bg-wine-soft/50 blur-3xl" />
      <div className="shell relative py-14 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 flex items-center justify-center gap-2 text-sm text-gold-hi"><MapPin size={16} />{t('heroPlace')}</p>
          <motion.h1 initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease: [0.2, 0.7, 0.2, 1] }} className="text-[clamp(2.28rem,5.6vw,4.55rem)]">{t('heroTitle')}</motion.h1>
          <motion.p initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.85 }} className="mx-auto mt-6 max-w-[34rem] text-lg leading-8 text-pearl/75">{t('heroSub')}</motion.p>
          <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.05 }} className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link className="btn btn-gold" to="/catalogue">{t('heroCta')}<ArrowRight size={17} /></Link>
            <a className="btn btn-line" href={phoneHref}><Phone size={17} />{t('heroCall')}</a>
          </motion.div>
          <p className="mt-8 font-serif text-lg italic text-pearl/55">{business.tagline}</p>
        </div>
      </div>
    </section>
  )
}
