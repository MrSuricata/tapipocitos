import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Armchair, CaretDown, Check, ShoppingBag, WhatsappLogo } from '@phosphor-icons/react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useStore } from '@/lib/store'
import { CATALOGO } from '@/lib/catalogo'
import type { Product } from '@/lib/types'
import { useCart, buildWhatsappConsultLink, type CartItem } from '@/lib/cart'
import { toast } from 'sonner'

interface ProductsProps {
  onNavigate: (view: string) => void
}

const display = { fontFamily: "'Playfair Display', serif" }
const eyebrow = 'text-[11px] font-medium uppercase tracking-[0.19em] text-[#805031]'
const control = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-offset-4'

interface Piece extends Omit<Product, 'category' | 'created_at' | 'material' | 'color' | 'dimensions'> {
  category: string
  details: { label: string; valor: string }[]
  alts?: string[]
}

// Se reutilizan trabajos fotografiados, sin presentarlos como existencias de tienda.
const references: Piece[] = ['sofa-verde', 'butacas-rayadas', 'almohadones', 'sofa-azul', 'recibidor', 'banco-curvo']
  .flatMap((id) => {
    const t = CATALOGO.find((item) => item.id === id)
    if (!t?.fotos.length) return []
    return [{
      id: 'taller-' + id,
      name: id === 'sofa-azul' ? 'Sofá azul de líneas rectas' : id === 'almohadones' ? 'Almohadones con vivo' :
        [t.titulo, t.tituloItalica].filter(Boolean).join(' '),
      description: t.texto,
      images: t.fotos.map((f) => f.src),
      alts: t.fotos.map((f) => f.alt),
      details: t.detalles,
      category: t.categoria,
      price: 'Consultar',
      featured: false,
    }]
  })

function adminPiece(product: Product): Piece {
  return {
    ...product,
    images: (product.images || []).filter(Boolean),
    details: [
      { label: 'Material', valor: product.material },
      { label: 'Medidas', valor: product.dimensions },
      { label: 'Color', valor: product.color },
    ].filter((row) => row.valor),
  }
}

function fmtPrice(price?: string) {
  const value = String(price ?? '').trim()
  if (!value || /^(?:a )?consultar$/i.test(value)) return 'Precio a consultar'
  if (/^\d+(?:\.\d{3})*(?:,\d+)?$/.test(value)) {
    const amount = Number(value.replace(/\./g, '').replace(',', '.'))
    if (Number.isFinite(amount) && amount > 0) return '$U ' + amount.toLocaleString('es-UY')
    return 'Precio a consultar'
  }
  return value
}

function PiecePhoto({ piece, index = 0, large = false }: { piece: Piece; index?: number; large?: boolean }) {
  const [failed, setFailed] = useState('')
  const src = piece.images[index]
  if (!src || failed === src) {
    return (
      <span className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#67402b] to-[#25150d] text-[#f5f0eb]">
        <Armchair size={48} aria-hidden="true" />
        <span className="text-sm">Consultá por fotos de esta pieza</span>
      </span>
    )
  }
  return (
    <img
      src={src}
      alt={piece.alts?.[index] || piece.name}
      onError={() => setFailed(src)}
      loading={large ? 'eager' : 'lazy'}
      className={'h-full w-full ' + (large ? 'object-contain' : 'object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.045]')}
    />
  )
}

function Actions({ piece, full = false }: { piece: Piece; full?: boolean }) {
  const { has, toggle } = useCart()
  const added = has(piece.id)
  const item: CartItem = { id: piece.id, name: piece.name, image: piece.images[0], category: piece.category, price: piece.price }
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => {
          toggle(item)
          toast.success(added ? 'Quitamos la pieza de tu presupuesto' : 'Agregamos la pieza a tu presupuesto')
        }}
        aria-label={added ? 'Quitar ' + piece.name + ' del presupuesto' : 'Agregar ' + piece.name + ' al presupuesto'}
        aria-pressed={added}
        className={control + (added ? ' bg-[#1a0f08] text-[#f5f0eb] hover:bg-[#472c1d]' : ' border border-[#1a0f08]/40 hover:bg-[#1a0f08]/5')}
      >
        {added ? <Check size={17} aria-hidden="true" /> : <ShoppingBag size={17} aria-hidden="true" />}
        {added ? 'En tu presupuesto' : 'Agregar al presupuesto'}
      </button>
      <a
        href={buildWhatsappConsultLink(item)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={'Consultar por ' + piece.name + ' en WhatsApp'}
        title="Consultar por WhatsApp"
        className={control + ' bg-[#15553e] text-white hover:bg-[#0e392a]' + (full ? '' : ' w-11 px-0')}
      >
        <WhatsappLogo size={20} aria-hidden="true" />
        {full && 'Consultar por WhatsApp'}
      </a>
    </div>
  )
}

function Details({ piece }: { piece: Piece }) {
  const [photo, setPhoto] = useState(0)
  return (
    <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-sm border-0 bg-[#f5f0eb] p-4 text-[#1a0f08] sm:p-7 md:grid-cols-2 md:gap-8 [&>button]:grid [&>button]:size-11 [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-[#fffcf8] [&>button]:opacity-100">
      <div className="min-w-0">
        <div className="h-[34dvh] bg-[#e9dfd4] md:h-[52dvh]">
          <PiecePhoto piece={piece} index={photo} large />
        </div>
        {piece.images.length > 1 && (
          <div className="mt-2 flex gap-2 overflow-x-auto p-1">
            {piece.images.map((src, i) => (
              <button
                key={i}
                type="button"
                aria-label={'Ver foto ' + (i + 1) + ' de ' + piece.images.length}
                aria-pressed={photo === i}
                onClick={() => setPhoto(i)}
                className={'size-14 shrink-0 ' + (photo === i ? 'outline-2 outline-offset-2 outline-[#805031]' : 'opacity-75')}
              >
                <img className="size-full object-cover" src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="min-w-0 md:pt-8">
        <p className={eyebrow}>{piece.category}</p>
        <DialogTitle className="mt-2 break-words text-3xl font-normal leading-tight tracking-tight" style={display}>{piece.name}</DialogTitle>
        <DialogDescription className="mt-4 whitespace-pre-line break-words text-[15px] leading-relaxed text-[#594638]">
          {piece.description || 'Consultanos por las telas, los colores y las medidas de esta pieza.'}
        </DialogDescription>
        <dl className="my-5 text-sm">
          {piece.details.map(({ label, valor }) => (
            <div key={label} className="flex justify-between gap-3 border-b border-[#1a0f08]/15 py-2">
              <dt className="text-[#805031]">{label}</dt>
              <dd className="min-w-0 break-words text-right">{valor}</dd>
            </div>
          ))}
        </dl>
        <p className="font-medium tabular-nums">{fmtPrice(piece.price)}</p>
        <Actions piece={piece} full />
      </div>
    </DialogContent>
  )
}

export function Products({ onNavigate }: ProductsProps) {
  const { products } = useStore()
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  // El store arranca con demo-1 y demo-2 y los conserva si falla la API.
  const published = products.filter((p) => !p.id.startsWith('demo-')).map(adminPiece)
  const pieces = published.length ? published : references
  const categories = ['', ...new Set(pieces.map((p) => p.category).filter(Boolean))]
  const active = categories.includes(filter) ? filter : ''
  const visible = pieces.filter((p) => !active || p.category === active)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
  const current = pieces.find((p) => p.id === selected)

  return (
    <section id="products" className="min-h-screen bg-[#f5f0eb] px-5 pb-20 pt-5 text-[#1a0f08] sm:px-8 lg:px-12 lg:pt-9" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="mx-auto max-w-[1240px]">
        <header className="grid items-end gap-4 sm:grid-cols-[1fr_minmax(230px,32%)] sm:gap-8">
          <div>
            <p className={eyebrow + ' flex items-center gap-3'}>
              <span aria-hidden="true" className="w-10 border-t border-dashed border-current" />
              Tapipocitos · Montevideo
            </p>
            <h1 className="mt-3 text-[clamp(2.65rem,6vw,5rem)] leading-[1.08] tracking-[-0.045em]" style={display}>
              Piezas <em className="text-[#885331]">a medida</em>
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#594638]">
            {published.length ? 'Elegí una pieza para ver sus detalles.' : 'Estos trabajos del taller te pueden servir de referencia.'}
            {' '}Armá tu presupuesto con las piezas que te gusten o consultanos por WhatsApp.
          </p>
        </header>

        <div className="my-6 flex items-center justify-between gap-4 border-y border-[#1a0f08]/15 py-2 lg:my-8">
          <nav aria-label="Filtrar piezas por categoría" className="hidden flex-wrap gap-1 md:flex">
            {categories.map((category) => (
              <button
                key={category} type="button" aria-pressed={active === category} onClick={() => setFilter(category)}
                className={control + (active === category ? ' bg-[#1a0f08] text-[#f5f0eb]' : ' hover:bg-[#1a0f08]/5')}
              >
                {category || 'Todas'}
              </button>
            ))}
          </nav>
          <label className="relative min-w-0 flex-1 md:hidden">
            <span className="sr-only">Filtrar piezas por categoría</span>
            <select value={active} onChange={(e) => setFilter(e.target.value)} className="min-h-11 w-full appearance-none truncate rounded-full bg-[#1a0f08] pl-4 pr-10 text-base text-[#f5f0eb]">
              {categories.map((category) => <option key={category} value={category}>{category || 'Todas las piezas'}</option>)}
            </select>
            <CaretDown size={16} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#f5f0eb]" />
          </label>
          <span role="status" className="shrink-0 text-xs tabular-nums text-[#6a5647]">{visible.length} {visible.length === 1 ? 'pieza' : 'piezas'}</span>
        </div>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-6">
          {visible.map((piece, i) => (
            <article key={piece.id} className={'flex min-w-0 flex-col ' + (visible.length === 1 || (visible.length % 3 === 2 && i < 2) ? 'lg:col-span-3' : 'lg:col-span-2')}>
              <button type="button" className="group block w-full text-left focus-visible:outline-offset-4" aria-label={'Ver detalles de ' + piece.name} onClick={() => setSelected(piece.id)}>
                <span className="relative block h-[clamp(16rem,75vw,27rem)] overflow-hidden rounded-sm bg-[#e4d9cd] md:h-[clamp(17rem,28vw,24rem)]">
                  <PiecePhoto piece={piece} />
                  {piece.featured && <span className="absolute left-4 top-4 rounded-full bg-[#1a0f08]/90 px-3 py-1.5 text-xs text-[#f5f0eb]">Destacado</span>}
                </span>
                <span className="mt-4 flex items-center justify-between gap-3">
                  <span className="min-w-0">
                    <span className={eyebrow}>{piece.category}</span>
                    <span className="mt-1 block break-words text-[1.65rem] leading-tight tracking-tight" style={display}>{piece.name}</span>
                  </span>
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-current/25 transition-colors group-hover:bg-[#1a0f08] group-hover:text-[#f5f0eb]"><ArrowUpRight size={20} /></span>
                </span>
              </button>
              <p className="mt-auto pt-2 text-sm font-medium tabular-nums text-[#594638]">{fmtPrice(piece.price)}</p>
              <Actions piece={piece} />
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#1a0f08]/20 pt-7">
          <h2 className="text-3xl tracking-tight" style={display}>¿Tenés otra pieza en mente?</h2>
          <button type="button" onClick={() => onNavigate('contact')} className={control + ' bg-[#1a0f08] text-[#f5f0eb] hover:bg-[#472c1d]'}>
            Contanos tu idea <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <Dialog open={!!current} onOpenChange={(open) => { if (!open) setSelected(null) }}>
        {current && <Details key={current.id} piece={current} />}
      </Dialog>
    </section>
  )
}
