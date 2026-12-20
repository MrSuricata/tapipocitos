import { ArrowUpRight, Envelope, FacebookLogo, InstagramLogo, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { TALLER, whatsapp } from '@/lib/taller'

interface FooterProps {
  onNavigate?: (view: string) => void
}

const NAV = [
  ['home', 'Inicio'],
  ['about', 'Nosotros'],
  ['services', 'Servicios'],
  ['products', 'Productos'],
  ['gallery', 'Trabajos'],
  ['contact', 'Contacto'],
] as const

const LINK = 'inline-flex min-h-9 max-w-full items-center gap-2.5 py-1 text-left leading-relaxed transition-colors hover:text-[#f6c590] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#efc08d]'
const HEADING = 'mb-3 text-xs font-medium uppercase tracking-[.2em] text-[#e8b380]'

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t-2 border-[#c97a40] bg-[#1a0f08] pt-2 text-[#f5f0eb]">
      <div aria-hidden="true" className="border-t border-dashed border-[#e8b380]/50" />
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 lg:pt-16">
        <div className="grid gap-x-8 gap-y-9 text-[15px] sm:grid-cols-2 lg:grid-cols-[1.25fr_.75fr_1fr_1fr]">
          <div>
            <img
              src="/marca/logo-horizontal-crema.png"
              alt="Tapipocitos, tapicería familiar desde 1975"
              width={920}
              height={255}
              loading="lazy"
              className="-mt-5 -ml-5 h-auto w-full max-w-[280px]"
            />
            <p className="mb-4 max-w-[29ch] leading-relaxed text-[#e4d6c7]">
              Retapizados, restauraciones y muebles a medida en Montevideo.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <a href={TALLER.instagram} target="_blank" rel="noopener noreferrer" className={LINK}>
                <InstagramLogo size={21} aria-hidden="true" />
                Instagram
              </a>
              <a href={TALLER.facebook} target="_blank" rel="noopener noreferrer" className={LINK}>
                <FacebookLogo size={21} aria-hidden="true" />
                Facebook
              </a>
            </div>
          </div>
          <nav aria-label="Navegación del pie de página">
            <p className={HEADING}>Explorá</p>
            <ul className="grid grid-cols-2 gap-x-3 sm:grid-cols-1">
              {NAV.map(([view, label]) => (
                <li key={view}>
                  <button type="button" onClick={() => onNavigate?.(view)} className={LINK}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0">
            <p className={HEADING}>Contacto</p>
            <address className="flex flex-col items-start not-italic">
              <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className={LINK}>
                <WhatsappLogo size={20} aria-hidden="true" className="shrink-0 text-[#e8b380]" />
                WhatsApp
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={`tel:${TALLER.internacional}`} className={LINK}>
                <Phone size={19} aria-hidden="true" className="shrink-0 text-[#e8b380]" />
                <span><span className="sr-only">Llamar al </span>{TALLER.telefono}</span>
              </a>
              <a href={`mailto:${TALLER.email}`} className={LINK}>
                <Envelope size={19} aria-hidden="true" className="shrink-0 text-[#e8b380]" />
                <span className="break-all">{TALLER.email}</span>
              </a>
            </address>
          </div>
          <div>
            <p className={HEADING}>El taller</p>
            <a href={TALLER.mapa} target="_blank" rel="noopener noreferrer" className={LINK}>
              <MapPin size={20} aria-hidden="true" className="mt-0.5 shrink-0 self-start text-[#e8b380]" />
              <span>
                {TALLER.direccion}<br />
                {TALLER.ciudad}, {TALLER.pais}
                <span className="sr-only"> (abrir en Google Maps)</span>
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#e4d6c7]">{TALLER.horario}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#f5f0eb]/20 pt-5 pr-16 text-xs text-[#d6c3b2]">
          <a href="/admin" className={LINK}>Admin</a>
          <p>&copy; {new Date().getFullYear()} Tapipocitos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
