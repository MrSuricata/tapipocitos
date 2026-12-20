import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Clock, Envelope, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { submitLead } from '@/lib/leads'
import { TALLER, whatsapp } from '@/lib/taller'

interface ContactProps {
  prefilledData?: {
    subject?: string
    productId?: string
    projectId?: string
    service?: string
    message?: string
  }
}

const QUICK_SERVICES = [
  'Retapizado de sofá',
  'Retapizado de silla',
  'Restauración',
  'Mueble a medida',
  'Proyecto comercial',
  'Otro',
]

const FIELDS = [
  { id: 'name', label: 'Nombre', type: 'text', complete: 'name', required: true },
  { id: 'email', label: 'Correo electrónico', type: 'email', complete: 'email', required: true },
  { id: 'phone', label: 'Teléfono', type: 'tel', complete: 'tel', required: false },
  { id: 'subject', label: 'Asunto', type: 'text', complete: 'off', required: false },
] as const

const INPUT_STYLE = 'border-[#b9a291] bg-[#fffdf9] text-[#2c1810] placeholder:text-[#775f50] shadow-none focus-visible:border-[#84401c] focus-visible:ring-[#9a481e]/25 md:text-base'
const LINK_STYLE = 'inline-flex max-w-full items-center gap-3 py-1.5 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a481e]'

export function Contact({ prefilledData }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: prefilledData?.subject || '',
    message: prefilledData?.message || '',
  })
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<'sent' | 'failed' | null>(null)

  useEffect(() => {
    if (prefilledData?.subject || prefilledData?.message) {
      setStatus(null)
      setFormData((prev) => ({
        ...prev,
        subject: prefilledData.subject || prev.subject,
        message: prefilledData.message || prev.message,
      }))
    }
  }, [prefilledData])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const { name, email, message, subject, phone } = formData
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Completá el nombre, el correo y el mensaje.')
      return
    }

    setStatus(null)
    setIsSubmitting(true)
    try {
      const ok = await submitLead({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: subject.trim() || 'Consulta desde la web',
        message: message.trim(),
        services: selectedServices,
        products: prefilledData?.message || '',
      })
      if (!ok) {
        setStatus('failed')
        return
      }
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setSelectedServices([])
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 bg-[#f5f0eb] px-5 py-16 text-[#2c1810] sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-y-9 lg:grid-cols-[.88fr_1.12fr] lg:gap-x-16 lg:gap-y-6">
        <div className="min-w-0">
          <p className="mb-4 text-xs font-medium uppercase tracking-[.25em] text-[#85401d]">Contacto</p>
          <h2 id="contact-heading" className="text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Hablemos de <em className="text-[#96491f]">tu mueble.</em>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#61483b]">
            Para pedir un presupuesto, mandanos una foto del mueble entero, otra del detalle y las medidas que tengas.
          </p>
          <a
            href={whatsapp(prefilledData?.message || prefilledData?.subject)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#126951] px-5 py-3 font-medium text-white transition-colors hover:bg-[#0b503d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#126951] sm:px-6"
          >
            <WhatsappLogo size={23} weight="fill" aria-hidden="true" />
            Escribinos por WhatsApp
          </a>
          <address className="mt-7 flex flex-col items-start gap-1 border-t border-dashed border-[#bba28c] pt-5 text-[15px] not-italic">
            <a href={`tel:${TALLER.internacional}`} className={LINK_STYLE}>
              <Phone size={20} className="shrink-0 text-[#90441e]" aria-hidden="true" />
              <span><span className="sr-only">Llamar al </span>{TALLER.telefono}</span>
            </a>
            <a href={`mailto:${TALLER.email}`} className={LINK_STYLE}>
              <Envelope size={20} className="shrink-0 text-[#90441e]" aria-hidden="true" />
              <span className="break-all">{TALLER.email}</span>
            </a>
            <a href={TALLER.mapa} target="_blank" rel="noopener noreferrer" className={LINK_STYLE}>
              <MapPin size={20} className="shrink-0 text-[#90441e]" aria-hidden="true" />
              <span>{TALLER.ubicacion}<span className="sr-only"> (abrir en Google Maps)</span></span>
              <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            </a>
            <p className="flex items-center gap-3 py-1.5">
              <Clock size={20} className="shrink-0 text-[#90441e]" aria-hidden="true" />
              {TALLER.horario}
            </p>
          </address>
        </div>

        <form
          onSubmit={handleSubmit}
          onChange={() => setStatus(null)}
          aria-labelledby="quote-title"
          aria-busy={isSubmitting}
          className="min-w-0 rounded-2xl border border-[#decebe] bg-[#fffcf7] p-5 shadow-[0_14px_45px_-30px_#623c23] sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-9"
        >
          <h3 id="quote-title" className="text-[1.8rem] leading-tight tracking-tight sm:text-3xl">
            Presupuesto sin cargo
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#61483b]">
            Si preferís escribirnos por acá, completá los campos marcados con *.
          </p>
          <fieldset disabled={isSubmitting} className="mt-6 space-y-6">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold">¿Qué necesitás? <span className="font-normal text-[#735947]">(opcional)</span></legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {QUICK_SERVICES.map((service) => {
                  const selected = selectedServices.includes(service)
                  return (
                    <label key={service} className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#90441e] ${selected ? 'border-[#96491f] bg-[#f6e7d9]' : 'border-[#d8c7b7] hover:border-[#96491f]'}`}>
                      <input
                        type="checkbox"
                        name="services"
                        value={service}
                        checked={selected}
                        onChange={() => setSelectedServices((prev) =>
                          prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
                        )}
                        className="size-4 shrink-0 accent-[#843e1a]"
                      />
                      {service}
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              {FIELDS.map(({ id, label, type, complete, required }) => (
                <div key={id} className="space-y-2">
                  <Label htmlFor={id}>
                    {label}{required && <span aria-hidden="true" className="text-[#8e381a]">*</span>}
                  </Label>
                  <Input
                    id={id}
                    name={id}
                    autoComplete={complete}
                    type={type}
                    required={required}
                    className={`${INPUT_STYLE} h-11`}
                    value={formData[id]}
                    onChange={(event) => setFormData({ ...formData, [id]: event.target.value })}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Mensaje <span aria-hidden="true" className="text-[#8e381a]">*</span></Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                className={`${INPUT_STYLE} min-h-28`}
                placeholder="Contanos qué pieza tenés, cuánto mide y qué te gustaría cambiar."
                value={formData.message}
                onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-auto min-h-12 w-full rounded-full bg-[#2c1810] px-6 py-3 text-base text-[#fffaf3] hover:bg-[#5c301a] focus-visible:ring-[#96491f]/40"
            >
              {isSubmitting ? 'Enviando…' : 'Pedir presupuesto'}
              <ArrowRight aria-hidden="true" />
            </Button>
          </fieldset>
          <div role="status" aria-live="polite">
            {status === 'sent' && (
              <p className="mt-4 text-sm text-[#125d42]">Recibimos tu consulta. Gracias por escribirnos.</p>
            )}
            {status === 'failed' && (
              <p className="mt-4 text-sm leading-relaxed text-[#8e321e]">
                No se pudo enviar la consulta. Volvé a intentarlo o{' '}
                <a
                  href={whatsapp(formData.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4"
                >
                  abrí el mensaje en WhatsApp
                </a>.
              </p>
            )}
          </div>
        </form>

        <div className="min-w-0 lg:col-start-1">
          <iframe
            title={`Mapa del taller en ${TALLER.ubicacion}`}
            src={TALLER.mapaEmbed}
            width="100%"
            height="200"
            className="rounded-xl border border-[#d6c6b7]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={TALLER.mapa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#833c19] underline underline-offset-4"
          >
            Ver en Google Maps <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
