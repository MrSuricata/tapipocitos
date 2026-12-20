import { WhatsappLogo } from '@phosphor-icons/react'
import { TALLER, whatsapp } from '@/lib/taller'

export function WhatsAppFab() {
  return (
    <a
      href={whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribinos por WhatsApp al ${TALLER.telefono} (se abre en otra pestaña)`}
      className="tp-phone"
    >
      <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
    </a>
  )
}
