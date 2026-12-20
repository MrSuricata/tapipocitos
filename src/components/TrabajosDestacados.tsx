import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { CATALOGO } from '@/lib/catalogo'

// Una sola ficha para portada, catálogo y enlaces de las redes.
const destacados = [
  ['sofa-verde','Sofá con faldón','Un asiento para tres'],
  ['chesterfield-bordo','Chesterfield','El capitoné, botón a botón'],
  ['recibidor','Banco con baúl','Guardado bajo el asiento'],
]

export function TrabajosDestacados() {
  return <section className="tp-edit tp-wrap">
    <p className="tp-kicker">Selección del taller</p>
    <div className="tp-heading">
      <h2 className="tp-title">De cerca, <em>cada detalle.</em></h2>
      <a className="tp-more" href="#trabajos">Todos los trabajos <ArrowRight size={19}/></a>
    </div>
    <div className="tp-tiles">
      {destacados.map(([id,title,subtitle])=>{
        const project = CATALOGO.find(p=>p.id===id)!
        const img = project.fotos[0]
        return <a key={id} href={'#trabajos/'+id} className="tp-tile">
          <div><img src={img.src} alt={img.alt} loading="lazy"/></div>
          <h3>{title}<ArrowUpRight size={21}/></h3><p>{subtitle}</p>
        </a>
      })}
    </div>
  </section>
}
