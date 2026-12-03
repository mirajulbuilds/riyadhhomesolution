import { Phone } from 'lucide-react'
import type { WhatsAppMessage } from '@/lib/contact'
import { CallLink, WhatsAppLink } from './ContactLinks'
import { BrandIcon } from './icons/BrandIcon'
import { useStrings } from './site-context'

interface Props {
  message?: WhatsAppMessage
  location: string
  category?: string
  service?: string
  className?: string
  /** Hero-sized buttons. */
  large?: boolean
}

/**
 * The standard WhatsApp + Call pair — side by side even on small phones. On phones the labels are
 * the short ones ("WhatsApp" / "Call"): two half-width buttons cannot hold "Message us on
 * WhatsApp", and a label must never spill out of its button. From 640px up the full labels are back and the
 * pair wraps onto two rows where the column is narrow (service page side card).
 */
export function CtaButtons({ message = { kind: 'general' }, location, category, service, className = '', large = false }: Props) {
  const t = useStrings()
  const size = large ? 'btn-lg' : ''
  return (
    <div className={`grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3 ${className}`}>
      <WhatsAppLink message={message} location={location} category={category} service={service} className={`btn btn-wa max-sm:min-w-0 max-sm:gap-1.5 max-sm:px-2 sm:px-5 ${size}`}>
        <BrandIcon name="whatsapp" size={20} className="shrink-0" />
        <span className="truncate sm:hidden">{t.cta.whatsapp}</span>
        <span className="hidden sm:inline">{t.cta.whatsappUs}</span>
      </WhatsAppLink>
      <CallLink location={location} category={category} service={service} className={`btn btn-call max-sm:min-w-0 max-sm:gap-1.5 max-sm:px-2 sm:px-5 ${size}`}>
        <Phone aria-hidden="true" className="size-5 shrink-0" />
        <span className="truncate sm:hidden">{t.cta.call}</span>
        <span className="hidden sm:inline">{t.cta.callNow}</span>
      </CallLink>
    </div>
  )
}
