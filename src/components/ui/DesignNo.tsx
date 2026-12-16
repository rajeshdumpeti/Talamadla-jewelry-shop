import { useI18n } from '../../i18n'
import { cn } from '../../lib/utils'

const sizes = { lg: 'px-4 py-1 text-2xl', md: 'px-3.5 py-0.5 text-xl', sm: 'px-2.5 py-0 text-base' } as const

/** The design number as a wine and gold badge: "No. 112". */
export function DesignNo({ no, size = 'md', className }: { no: number; size?: keyof typeof sizes; className?: string }) {
  const { t } = useI18n()
  return <span className={cn('inline-flex items-baseline gap-1.5 whitespace-nowrap rounded-full border-2 border-gold bg-wine font-bold leading-snug text-gold-hi tabular-nums', sizes[size], className)}>{t('noLabel')} {no}</span>
}
