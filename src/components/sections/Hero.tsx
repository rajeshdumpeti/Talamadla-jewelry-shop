import { ArrowDown, Phone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { business, phoneHref } from '../../data/business'
export function Hero() {
  const reduced = useReducedMotion()
  const heroImageUrl = `${import.meta.env.BASE_URL}images/hero/hero-jewellery.png`
  return <section id="home" className="relative min-h-[720px] overflow-hidden pt-[114px] md:min-h-[760px] lg:pt-[74px]">
    <div style={{ backgroundImage: `url(${heroImageUrl})` }} className="absolute inset-0 bg-cover bg-[72%_center] opacity-80 md:bg-center" role="img" aria-label="Temple-inspired gold necklace and earrings arranged on burgundy silk" />
    <div className="absolute inset-0 bg-[linear-gradient(90deg,#1b1114_2%,rgba(27,17,20,.97)_33%,rgba(27,17,20,.72)_57%,rgba(27,17,20,.1)_88%),linear-gradient(0deg,#1b1114_0%,transparent_32%)]" />
    <motion.div aria-hidden="true" animate={reduced ? undefined : { x: ['-10%', '22%', '-10%'], opacity: [.08, .18, .08] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} className="absolute -top-1/3 left-1/3 h-[1000px] w-[280px] rotate-[20deg] bg-gradient-to-b from-transparent via-gold/25 to-transparent blur-3xl" />
    <motion.div aria-hidden="true" animate={reduced ? undefined : { rotate: [0, 5, 0], scale: [1, 1.04, 1] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-[12%] top-[25%] hidden size-[320px] rounded-full border border-gold/20 md:block">
      <div className="absolute inset-8 rounded-full border border-wine/15" />
      <div className="absolute inset-20 rounded-full border border-gold/15" />
    </motion.div>
    <div className="page-shell relative z-10 flex min-h-[596px] items-center py-14 md:min-h-[686px]"><motion.div initial={reduced ? false : 'hidden'} animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .12 } } }} className="max-w-[590px]">
      <motion.p variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }} className="eyebrow mb-6">Tradition <span>•</span> Craftsmanship <span>•</span> Trust</motion.p>
      <motion.h1 variants={{ hidden: { opacity: 0, y: 25 }, show: { opacity: 1, y: 0 } }} className="max-w-[580px] font-serif text-[clamp(2.35rem,5vw,4.6rem)] leading-[1.02] tracking-[-.03em] text-ivory">Jewellery for <em className="font-normal text-gold">Meaningful</em> Moments.</motion.h1>
      <motion.div variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }} className="my-6 h-px w-20 origin-left bg-gradient-to-r from-gold to-transparent" />
      <motion.p variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="max-w-lg font-serif text-base italic leading-7 text-ivory/68 sm:text-lg">“{business.tagline}”</motion.p>
      <motion.div variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }} className="mt-8 flex flex-col gap-3 min-[390px]:flex-row"><motion.a whileHover={reduced ? undefined : { y: -3 }} whileTap={reduced ? undefined : { scale: .98 }} className="btn-gold" href="#collections">Explore Collections <ArrowDown size={16} /></motion.a><motion.a whileHover={reduced ? undefined : { y: -3 }} whileTap={reduced ? undefined : { scale: .98 }} className="btn-outline hero-outline" href={phoneHref}><Phone size={16} /> Call the Owner</motion.a></motion.div>
    </motion.div></div>
    <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={reduced ? undefined : { opacity: 1, y: [0, -5, 0] }} transition={{ opacity: { delay: 1 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }} className="absolute bottom-8 left-4 z-10 hidden items-center gap-3 rounded-full border border-white/55 bg-white/55 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[.16em] text-wine shadow-lg backdrop-blur-md sm:flex md:left-[max(2rem,calc((100vw-1240px)/2))]">
      <span className="size-1.5 rounded-full bg-gold shadow-[0_0_0_5px_rgba(173,123,39,.12)]" /> Kamareddy • Telangana
    </motion.div>
    <div aria-hidden="true" className="absolute bottom-8 right-6 hidden items-center gap-3 text-[10px] uppercase tracking-[.3em] text-ivory/40 md:flex"><span className="h-px w-12 bg-gold/40" /> Scroll to discover</div>
  </section>
}
