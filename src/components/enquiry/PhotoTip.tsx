import { ImagePlus } from 'lucide-react'
import { useI18n } from '../../i18n'

/** WhatsApp links cannot carry photos, so customers add them inside the chat after it opens. */
export function PhotoTip({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  return (
    <p className={`flex items-start gap-2.5 text-left text-base leading-6 text-pearl/75 ${className}`}>
      <ImagePlus size={20} className="mt-0.5 flex-none text-gold" aria-hidden />
      <span>{t('photoTip')}</span>
    </p>
  )
}
