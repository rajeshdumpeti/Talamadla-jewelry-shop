import { MessageCircle } from 'lucide-react'
import { hello, whatsappHref } from '../../data/business'
import { useI18n } from '../../i18n'
import { createNumberEnquiryUrl } from '../../lib/catalogueEnquiry'
import { parseDesignNumber } from '../../lib/designNo'

/** Friendly empty state, shared by the search dropdown and the catalogue. */
export function NoResults({ query }: { query: string }) {
  const { t } = useI18n()
  // The message to the shop is in English, like the other enquiries.
  const no = parseDesignNumber(query)
  const href = no !== null ? createNumberEnquiryUrl(no) : whatsappHref(`${hello}, I searched for “${query}” on your website and could not find it. Could you help me?`)
  return (
    <div className="px-5 py-6 text-center">
      <p className="font-serif text-xl">{t('noMatchTitle')} “{query}”</p>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-pearl/65">{t('noMatchBody')}</p>
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-5"><MessageCircle size={17} />{t('askUsWa')}</a>
    </div>
  )
}
