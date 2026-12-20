import { useMemo, useRef, useState, type ComponentProps, type KeyboardEvent, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CaretDown, CornersOut, LinkSimple, WhatsappLogo, X } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useStore } from '@/lib/store'
import { CATALOGO, type CatalogoTrabajo } from '@/lib/catalogo'
import { TALLER, whatsapp } from '@/lib/taller'

// Los proyectos anteriores de la base son ejemplos con fotos de otros muebles.
const DESDE = '2026-11-10'
const display = { fontFamily: "'Playfair Display', serif" }
const eyebrow = 'text-[11px] font-medium uppercase tracking-[0.19em]'
const roundControl = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-current/25 transition-colors hover:bg-current/10 focus-visible:outline-offset-4'

interface CatalogoProps {
  onNavigate: (view: string, data?: { filter?: string; projectId?: string; subject?: string; message?: string }) => void
  filter?: string
  projectId?: string
}

function categorySlug(value = '') {
  const slug = value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return slug === 'restauracion' ? 'restauraciones' : slug
}

export function galleryHref(filter?: string, projectId?: string) {
  const slug = categorySlug(filter)
  return '#trabajos' + (projectId ? '/' + encodeURIComponent(projectId) : '') + (slug ? '?tipo=' + slug : '')
}

// Los enlaces también se pueden copiar y abrir en otra pestaña.
function GalleryLink({ onNavigate, filter, projectId, ...props }: CatalogoProps & ComponentProps<'a'>) {
  return (
    <a
      {...props}
      href={galleryHref(filter, projectId)}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        onNavigate('gallery', { filter, projectId })
      }}
    />
  )
}

function titleOf(t: CatalogoTrabajo) {
  return [t.titulo, t.tituloItalica].filter(Boolean).join(' ')
}

function folio(n: number) {
  return String(n).padStart(2, '0')
}

export function Catalogo({ onNavigate, filter, projectId }: CatalogoProps) {
  const { projects, loading } = useStore()
  const trabajos = useMemo<CatalogoTrabajo[]>(() => {
    const extra = projects
      .filter((p) => !p.id.startsWith('demo') && p.images?.some(Boolean) && (p.created_at ?? '') >= DESDE)
      .map((p) => {
        const fecha = new Date(p.completed_date)
        const detalles: CatalogoTrabajo['detalles'] = []
        if (p.materials?.length) detalles.push({ label: 'Materiales', valor: p.materials.join(', ') })
        if (p.completed_date && !Number.isNaN(fecha.getTime())) {
          detalles.push({ label: 'Fecha', valor: fecha.toLocaleDateString('es-UY', { month: 'long', year: 'numeric', timeZone: 'UTC' }) })
        }
        return {
          id: p.id,
          titulo: p.title,
          categoria: p.category,
          texto: p.description,
          detalles,
          fotos: p.images.filter(Boolean).map((src, i) => ({ src, alt: `${p.title} · Foto ${i + 1}` })),
        }
      })
    return [...CATALOGO, ...extra]
  }, [projects])

  // Servicios y el panel usan «Restauraciones», el catálogo usa «Restauración».
  const categories = new Map<string, string>([['', 'Todos']])
  for (const t of trabajos) {
    const slug = categorySlug(t.categoria)
    if (!categories.has(slug)) categories.set(slug, slug === 'restauraciones' ? 'Restauraciones' : t.categoria)
  }
  const selected = categorySlug(filter)
  const active = categories.has(selected) ? selected : ''
  const current = trabajos.find((item) => item.id === projectId)
  const filtered = active && (!current || categorySlug(current.categoria) === active)
    ? trabajos.filter((t) => categorySlug(t.categoria) === active)
    : trabajos
  const missing = Boolean((projectId && !current) || (selected && !active && !current))

  return (
    <section
      className="bg-[#F5F0EB] px-5 pb-20 pt-5 text-[#1a0f08] sm:px-8 lg:px-12 lg:pt-9"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="mx-auto max-w-[1240px]">
        {current ? (
          <Project
            key={current.id}
            trabajo={current}
            trabajos={filtered}
            filter={categorySlug(current.categoria) === active ? active : ''}
            onNavigate={onNavigate}
          />
        ) : (
          <>
            <header className="grid items-end gap-4 sm:grid-cols-[1fr_minmax(220px,30%)] sm:gap-8">
              <div>
                <p className={eyebrow + ' flex items-center gap-3 text-[#805031]'}>
                  <span aria-hidden="true" className="w-10 border-t border-dashed border-current" />
                  Tapipocitos · Montevideo
                </p>
                <h1 className="mt-3 text-[clamp(2.65rem,6vw,5rem)] leading-[1.08] tracking-[-0.045em]" style={display}>
                  Trabajos <em className="text-[#885331]">del taller</em>
                </h1>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-[#594638]">
                Abrí una pieza para ver las fotos de cerca, los materiales y las terminaciones.
              </p>
            </header>

            {missing && (
              <p role="status" className="mt-5 border-l-2 border-[#a0744b] pl-4 text-sm">
                {loading ? 'Buscando en el catálogo…' : 'Ese enlace ya no está disponible. Podés recorrer los trabajos del taller.'}
              </p>
            )}
            <div className="mb-6 mt-6 flex items-center justify-between gap-4 border-y border-[#1a0f08]/15 py-2 lg:my-8">
              <nav aria-label="Filtrar por tipo de trabajo" className="hidden flex-wrap gap-1 md:flex">
                {Array.from(categories, ([slug, name]) => (
                  <GalleryLink
                    key={slug}
                    filter={slug}
                    onNavigate={onNavigate}
                    aria-current={active === slug ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm transition-colors ${active === slug
                      ? 'bg-[#1a0f08] text-[#F5F0EB]'
                      : 'hover:bg-[#1a0f08]/5'}`}
                  >
                    {name}
                  </GalleryLink>
                ))}
              </nav>
              <label className="relative min-w-0 flex-1 md:hidden">
                <span className="sr-only">Filtrar trabajos por categoría</span>
                <select
                  value={active}
                  onChange={(e) => onNavigate('gallery', { filter: e.target.value })}
                  className="min-h-11 w-full appearance-none truncate rounded-full bg-[#1a0f08] pl-4 pr-10 text-base text-[#F5F0EB]"
                >
                  {Array.from(categories, ([slug, name]) => (
                    <option key={slug} value={slug}>{slug ? name : 'Todos los trabajos'}</option>
                  ))}
                </select>
                <CaretDown size={16} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#F5F0EB]" />
              </label>
              <span className="shrink-0 text-xs tabular-nums text-[#6a5647]" role="status">
                {filtered.length} {filtered.length === 1 ? 'trabajo' : 'trabajos'}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-6 lg:gap-y-10">
              {filtered.map((t, i) => {
                const count = filtered.length
                const single = count === 1
                // Una apertura a doble ancho y una última fila sin huecos.
                const wide = !active && i === 0 && count % 3 !== 0
                const half = (active && count % 3 !== 0 && i < 2) || (count % 3 === 1 && i >= count - 2)
                const span = single
                  ? 'md:col-span-2 lg:col-span-6 md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:bg-[#fffcf8]'
                  : wide ? 'lg:col-span-4' : half ? 'lg:col-span-3' : 'lg:col-span-2'
                return (
                  <GalleryLink
                    key={t.id}
                    onNavigate={onNavigate}
                    projectId={t.id}
                    filter={active}
                    className={`group block min-w-0 focus-visible:outline-offset-4 ${span}`}
                  >
                    <div className="relative h-[clamp(17rem,75vw,27rem)] overflow-hidden rounded-sm bg-[#e4d9cd] md:h-[clamp(18rem,30vw,24rem)]">
                      <img
                        src={t.fotos[0].src}
                        alt={t.fotos[0].alt}
                        loading={i < 2 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.045]"
                      />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-[#1a0f08]/80 px-3 py-1.5 text-[11px] tracking-wide text-[#F5F0EB]">
                        {t.fotos.length} {t.fotos.length === 1 ? 'foto' : 'fotos'}
                      </span>
                    </div>
                    <div className={`mt-4 flex items-center justify-between gap-3 ${single ? 'md:mt-0 md:p-8 lg:p-12' : ''}`}>
                      <div className="min-w-0">
                        <p className={eyebrow + ' text-[#805031]'}>{t.categoria}</p>
                        <h2 className="mt-1 break-words text-[1.65rem] leading-tight tracking-tight" style={display}>
                          {t.titulo} {t.tituloItalica && <em>{t.tituloItalica}</em>}
                        </h2>
                        {single && (
                          <>
                            <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-[#594638]">{t.texto}</p>
                            <span className="mt-5 inline-block border-b border-current pb-1 text-sm">Ver trabajo</span>
                          </>
                        )}
                      </div>
                      <span aria-hidden="true" className={roundControl + ' group-hover:bg-[#1a0f08] group-hover:text-[#F5F0EB]'}>
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </GalleryLink>
                )
              })}
            </div>
            <div
              className="mt-12 flex flex-wrap items-center justify-between gap-6 bg-[#1a0f08] p-7 text-[#F5F0EB] sm:p-10"
              style={{ backgroundImage: 'radial-gradient(ellipse at top right, #67402b 0%, transparent 72%)' }}
            >
              <div>
                <h2 style={display} className="text-3xl tracking-tight sm:text-4xl">¿Tenés un mueble para renovar?</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F0EB]/80">Mandanos una foto y las medidas aproximadas. Contanos qué te gustaría cambiar.</p>
              </div>
              <a
                href={whatsapp('Hola, Tapipocitos. Vi los trabajos del taller y quiero consultar por mi mueble.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F5F0EB] px-5 text-sm font-medium text-[#1a0f08] hover:bg-white"
              >
                <WhatsappLogo size={21} /> Consultar por WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

type ProjectProps = CatalogoProps & { trabajo: CatalogoTrabajo; trabajos: CatalogoTrabajo[] }

function Project({ trabajo: t, trabajos, filter, onNavigate }: ProjectProps) {
  const index = trabajos.indexOf(t)
  const adjacent = (step: number) => trabajos[(index + step + trabajos.length) % trabajos.length]
  const title = titleOf(t)
  const message = `Hola, Tapipocitos. Vi «${title}» en el catálogo y quiero consultar por un trabajo similar.`

  const copyLink = async () => {
    try {
      const url = new URL(galleryHref(undefined, t.id), window.location.href)
      url.search = ''
      await navigator.clipboard.writeText(url.href)
      toast.success('Enlace del trabajo copiado')
    } catch {
      toast.info('Podés copiar el enlace desde la barra de direcciones.')
    }
  }

  return (
    <article>
      <nav aria-label="Recorrer el catálogo" className="mb-5 flex items-center justify-between gap-2 text-sm sm:mb-7">
        <GalleryLink onNavigate={onNavigate} filter={filter} className="inline-flex min-h-11 items-center gap-2 hover:underline">
          <ArrowLeft aria-hidden="true" size={18} /> {filter ? 'Volver a la selección' : 'Ver todos los trabajos'}
        </GalleryLink>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="hidden text-xs tabular-nums tracking-widest text-[#725945] sm:block">
            {folio(index + 1)} / {folio(trabajos.length)}
          </span>
          {trabajos.length > 1 ? (
            <>
              <GalleryLink
                onNavigate={onNavigate}
                filter={filter}
                projectId={adjacent(-1).id}
                className={roundControl}
                aria-label={`Trabajo anterior, ${titleOf(adjacent(-1))}`}
              >
                <ArrowLeft size={18} />
              </GalleryLink>
              <GalleryLink
                onNavigate={onNavigate}
                filter={filter}
                projectId={adjacent(1).id}
                className={roundControl}
                aria-label={`Trabajo siguiente, ${titleOf(adjacent(1))}`}
              >
                <ArrowRight size={18} />
              </GalleryLink>
            </>
          ) : (
            <GalleryLink onNavigate={onNavigate} className="inline-flex min-h-11 items-center gap-2 hover:underline">
              Ver todos <ArrowRight aria-hidden="true" size={18} />
            </GalleryLink>
          )}
        </div>
      </nav>

      <div className="grid min-w-0 bg-[#fffcf8] shadow-[0_20px_60px_-32px_rgba(26,15,8,.32)] lg:grid-cols-[1.2fr_1fr]">
        <Photos fotos={t.fotos} />
        <div
          className="min-w-0 px-5 pb-8 pt-5 sm:px-10 sm:py-10 lg:px-12 lg:py-12"
          style={{ backgroundImage: 'linear-gradient(90deg, rgba(95,60,32,.045), transparent 7%)' }}
        >
          <p className={eyebrow + ' flex items-center gap-3 text-[#815034]'}>
            <span className="text-2xl italic tracking-tight" style={display}>{folio(index + 1)}</span>
            <span className="w-8 border-t border-dashed border-current" aria-hidden="true" /> {t.categoria}
          </p>
          <h1 className="mt-4 break-words text-[clamp(2.1rem,4.1vw,3.65rem)] leading-[1.09] tracking-[-0.035em]" style={display}>
            {t.titulo} {t.tituloItalica && <em className="block text-[#885331]">{t.tituloItalica}</em>}
          </h1>
          <p className="mt-6 break-words text-[15px] leading-[1.75] text-[#574234] sm:text-base">{t.texto}</p>
          {t.detalles.length > 0 && (
            <dl className="mt-7 divide-y divide-[#1a0f08]/10 border-y border-[#1a0f08]/10">
              {t.detalles.map(({ label, valor }) => (
                <div className="flex items-baseline justify-between gap-3 py-3" key={label}>
                  <dt className="text-xs text-[#6a5647]">{label}</dt>
                  <dd className="min-w-0 break-words text-right text-sm">
                    {t.id === 'taller' && label === 'Taller'
                      ? <a href={TALLER.mapa} target="_blank" rel="noopener noreferrer" className="hover:underline">{TALLER.direccion}, {TALLER.ciudad}</a>
                      : valor}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsapp(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1a0f08] px-5 py-3 text-sm font-medium text-[#F5F0EB] transition-colors hover:bg-[#55331e]"
            >
              <WhatsappLogo size={20} /> Consultar por WhatsApp
            </a>
            <button onClick={copyLink} className={roundControl} aria-label="Copiar enlace del trabajo" title="Copiar enlace del trabajo">
              <LinkSimple size={19} />
            </button>
          </div>
          <button
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm underline decoration-[#1a0f08]/30 underline-offset-4 hover:decoration-current"
            onClick={() => onNavigate('contact', { projectId: t.id, subject: `Consulta sobre ${title}`, message })}
          >
            Consultar por formulario
          </button>
        </div>
      </div>

      {trabajos.length > 1 && (
        <GalleryLink
          onNavigate={onNavigate}
          filter={filter}
          projectId={adjacent(1).id}
          className="group mt-10 flex items-center gap-4 border-t border-dashed border-[#1a0f08]/25 py-5 sm:gap-6"
        >
          <img src={adjacent(1).fotos[0].src} alt="" loading="lazy" className="size-16 shrink-0 rounded-sm object-cover sm:size-20" />
          <div className="min-w-0 flex-1">
            <p className={eyebrow + ' text-[#805031]'}>Siguiente trabajo</p>
            <h2 style={display} className="mt-1 break-words text-xl leading-tight sm:text-3xl">{titleOf(adjacent(1))}</h2>
          </div>
          <span aria-hidden="true" className={roundControl + ' group-hover:bg-[#1a0f08] group-hover:text-[#F5F0EB]'}>
            <ArrowRight size={20} />
          </span>
        </GalleryLink>
      )}
    </article>
  )
}

function Photos({ fotos }: Pick<CatalogoTrabajo, 'fotos'>) {
  const [selected, setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const index = Math.min(selected, fotos.length - 1)
  const photo = fotos[index]
  const multiple = fotos.length > 1

  const step = (dir: number) => setSelected((prev) => (prev + dir + fotos.length) % fotos.length)
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') step(1)
    else if (event.key === 'ArrowLeft') step(-1)
    else return
    event.preventDefault()
  }
  const onTouchStart = (event: TouchEvent) => {
    const finger = event.touches[0]
    touch.current = event.touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null
  }
  const onTouchEnd = (event: TouchEvent) => {
    if (!touch.current) return
    const dx = event.changedTouches[0].clientX - touch.current.x
    const dy = event.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  return (
    <figure className="min-w-0 p-3 sm:p-6 lg:flex lg:flex-col" onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-label={`Ampliar foto. ${photo.alt}`}
        className="group relative block h-[clamp(230px,72vw,460px)] w-full cursor-zoom-in touch-pan-y overflow-hidden bg-[#efe8df] lg:h-auto lg:min-h-[390px] lg:flex-1"
        onClick={() => dialog.current?.showModal()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"
        />
        <span aria-hidden="true" className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-[#1a0f08]/80 text-[#F5F0EB]">
          <CornersOut size={20} />
        </span>
      </button>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-[13px] leading-relaxed text-[#695344]" aria-live="polite">
        <span>{photo.alt}</span>
        {multiple && <span className="shrink-0 tabular-nums">{folio(index + 1)} / {folio(fotos.length)}</span>}
      </figcaption>
      {multiple && (
        <div className="mt-3 flex flex-wrap gap-3 p-1">
          {fotos.map((f, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ver foto ${i + 1}. ${f.alt}`}
              aria-pressed={i === index}
              onClick={() => setSelected(i)}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-sm outline-offset-2 sm:h-16 sm:w-20 ${i === index
                ? 'outline-2 outline-[#895332]'
                : 'opacity-70 hover:opacity-100'}`}
            >
              <img loading="lazy" src={f.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label="Vista ampliada del trabajo"
        className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none bg-[#1a0f08] p-0 text-[#F5F0EB] backdrop:bg-[#1a0f08]"
      >
        <div className="flex h-full flex-col items-center gap-4 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <div className="flex w-full items-center justify-between">
            <span className={eyebrow}>Foto {index + 1} de {fotos.length}</span>
            <button className={roundControl} onClick={() => dialog.current?.close()} aria-label="Cerrar foto ampliada">
              <X size={20} />
            </button>
          </div>
          <img
            src={photo.src}
            alt={photo.alt}
            className="min-h-0 w-full flex-1 object-contain"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          />
          <div className="flex w-full max-w-3xl items-center justify-center gap-4">
            {multiple && <button aria-label="Foto anterior" className={roundControl} onClick={() => step(-1)}><ArrowLeft size={20} /></button>}
            <p aria-live="polite" className="min-w-0 flex-1 text-center text-sm">{photo.alt}</p>
            {multiple && <button aria-label="Foto siguiente" className={roundControl} onClick={() => step(1)}><ArrowRight size={20} /></button>}
          </div>
        </div>
      </dialog>
    </figure>
  )
}
