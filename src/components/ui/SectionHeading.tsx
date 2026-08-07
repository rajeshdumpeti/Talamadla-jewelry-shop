import { motion, useReducedMotion } from 'motion/react'

export function SectionHeading({ eyebrow, title, body, align = 'center' }: { eyebrow: string; title: string; body?: string; align?: 'center' | 'left' }) {
  const reduced = useReducedMotion()
  return <motion.div initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    <p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2>
    {body && <p className="mt-5 text-[0.98rem] leading-7 text-ivory/62">{body}</p>}
    <motion.div initial={reduced ? false : { scaleX: 0 }} whileInView={reduced ? undefined : { scaleX: 1 }} viewport={{ once: true }} className={align === 'center' ? 'gold-rule mx-auto' : 'gold-rule'} />
  </motion.div>
}
