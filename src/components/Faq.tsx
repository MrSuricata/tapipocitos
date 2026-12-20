import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { TALLER, whatsapp } from '@/lib/taller'

const FAQS = [
  {
    q: '¿Cómo pido un presupuesto?',
    a: 'El presupuesto es sin cargo. Para retapizar, mandanos una foto del mueble entero y otra del desgaste. Para una pieza nueva, pasanos las medidas del espacio.',
    link: { href: whatsapp(), label: 'Consultar por WhatsApp' },
  },
  {
    q: '¿Retiran y entregan el mueble a domicilio?',
    a: 'Sí. Coordinamos el retiro y la entrega en Montevideo y el área metropolitana.',
  },
  {
    q: '¿Cuánto demora un trabajo?',
    a: 'El plazo habitual es de una a tres semanas. Depende del estado del mueble y del trabajo que haya que hacer. Consultanos por la fecha para tu pieza.',
  },
  {
    q: '¿Dan garantía?',
    a: 'Los armazones que fabricamos tienen garantía de por vida. En retapizados y restauraciones garantizamos la mano de obra y los materiales.',
  },
  {
    q: '¿Puedo llevar mi propia tela?',
    a: 'Sí. Podés traer tu tela o elegir entre las telas nacionales e importadas del taller.',
  },
  {
    q: '¿Hacen muebles a medida?',
    a: 'Sí. Diseñamos y fabricamos sofás, sillones y otras piezas según el espacio y el uso que les vas a dar.',
  },
  {
    q: '¿Dónde queda el taller?',
    a: `${TALLER.ubicacion}. ${TALLER.horario}.`,
    link: { href: TALLER.mapa, label: 'Ver en Google Maps' },
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-[#fffaf4] px-5 py-16 text-[#2c1810] sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[.25em] text-[#85401d]">
            Antes de empezar
          </p>
          <h2 id="faq-title" className="text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            Preguntas <em className="text-[#96491f]">frecuentes.</em>
          </h2>
        </div>
        <Accordion type="single" collapsible className="border-t border-[#d6c6b7]">
          {FAQS.map(({ q, a, link }, i) => (
            <AccordionItem key={q} value={`item-${i}`} className="border-[#d6c6b7] last:border-b">
              <AccordionTrigger className="items-center rounded-none py-5 text-left text-base hover:text-[#85401d] focus-visible:ring-[#96491f]/40 sm:text-lg">
                {q}
              </AccordionTrigger>
              <AccordionContent className="pr-5 pb-5 text-base leading-relaxed text-[#61483b]">
                <p>{a}</p>
                {link && (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block font-medium text-[#833c19] underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
