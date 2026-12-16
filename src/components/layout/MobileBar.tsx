import { Bookmark, MessageCircle, Phone } from 'lucide-react'
import { generalWhatsappHref, phoneHref } from '../../data/business'
import { useI18n } from '../../i18n'
import { useEnquiryList } from '../../state/enquiryList'

export function MobileBar() {
  const { t } = useI18n()
  const list = useEnquiryList()
  const cell = 'flex min-h-[3.75rem] flex-col items-center justify-center gap-0.5 text-sm font-semibold text-gold-hi'
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/30 bg-velvet-deep/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <a className={cell} href={phoneHref}><Phone size={18} />{t('call')}</a>
      <button className={`${cell} relative border-x border-gold/20`} onClick={() => list.setOpen(true)}>
        <Bookmark size={18} />{t('save')}{list.ids.length > 0 && <span className="absolute right-[28%] top-1.5 grid min-w-4 place-items-center rounded-full bg-gold-hi px-1 text-[10px] font-bold text-velvet">{list.ids.length}</span>}
      </button>
      <a className={cell} href={generalWhatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />{t('whatsapp')}</a>
    </div>
  )
}
