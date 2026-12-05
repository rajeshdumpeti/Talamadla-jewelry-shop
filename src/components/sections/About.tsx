import { useI18n } from '../../i18n'

export function About() {
  const { t } = useI18n()
  const points = [[t('a1t'), t('a1b')], [t('a2t'), t('a2b')], [t('a3t'), t('a3b')], [t('a4t'), t('a4b')]] as const
  return (
    <section id="about" className="band" aria-labelledby="about-title">
      <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 id="about-title" className="text-4xl sm:text-5xl">{t('aboutTitle')}</h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-pearl/75">{t('aboutBody')}</p>
        </div>
        <dl className="divide-y divide-gold/25 border-y border-gold/25">
          {points.map(([title, body]) => (
            <div key={title} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6"><dt className="font-serif text-xl text-gold-hi">{title}</dt><dd className="text-pearl/75">{body}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
