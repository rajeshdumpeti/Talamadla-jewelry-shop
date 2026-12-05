import { Plus } from 'lucide-react'
import { useI18n } from '../../i18n'
import { SectionHead } from '../ui/SectionHead'

export function Faq() {
  const { t } = useI18n()
  const items = t('faq') as readonly (readonly string[])[]
  return (
    <section id="faq" className="band" aria-labelledby="faq-title">
      <div className="shell max-w-3xl">
        <SectionHead id="faq-title" title={t('faqTitle')} />
        <div className="mt-8 divide-y divide-gold/25 border-y border-gold/25">
          {items.map(([q, a]) => (
            <details key={q} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-xl [&::-webkit-details-marker]:hidden">{q}<Plus size={20} className="flex-none text-gold transition group-open:rotate-45" /></summary>
              <p className="max-w-[60ch] pb-5 leading-7 text-pearl/75">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
