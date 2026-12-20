import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, WhatsappLogo } from '@phosphor-icons/react'
import { useSiteSettings } from '@/lib/settings'
import { whatsapp } from '@/lib/taller'
import { CATALOGO } from '@/lib/catalogo'

const selection = [
  ['banquetas-punta-del-este','Banqueta curva','Punta del Este'],
  ['almohadones','Almohadones con vivo','Detalles'],
  ['chesterfield-bordo','Chesterfield en cuero','Restauración'],
  ['banco-curvo','Banco a medida','Interiores'],
]

export function Hero({onNavigate}: {onNavigate: (view: string) => void}) {
  const { hero_title, hero_accent, hero_subtitle } = useSiteSettings()
  const [index,setIndex] = useState(0)
  const [id,title,detail] = selection[index]
  const img = CATALOGO.find(p=>p.id===id)!.fotos[0]
  const step = (offset:number) => setIndex(i => (i + offset + selection.length) % selection.length)
  return <section className="tp-cover" aria-label="Tapicería en Montevideo">
    <div className="tp-intro">
      <p className="tp-kicker">Montevideo · Desde 1975</p>
      <h1>{hero_title}<em>{hero_accent}</em></h1>
      <p className="tp-body">{hero_subtitle}</p>
      <div className="tp-actions">
        <a className="tp-btn" href={whatsapp('Hola, Tapipocitos. Me gustaría pedir un presupuesto. ¿Les puedo pasar una foto y las medidas?')} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={21}/> Pedí presupuesto
        </a>
        <button className="tp-more" onClick={()=>onNavigate('gallery')}>Ver trabajos <ArrowRight size={19}/></button>
      </div>
    </div>
    <div className="tp-shot" role="group" aria-label="Trabajos en portada">
      <a className="tp-photo" href={'#trabajos/'+id} aria-label={'Ver '+title}>
        <img key={id} src={img.src} alt={img.alt} fetchPriority="high"/>
        <div className="tp-legend" aria-live="polite">
          <small>{detail}</small><span>{title} <ArrowUpRight size={19}/></span>
        </div>
      </a>
      <div className="tp-switch">
        <button aria-label="Trabajo anterior" onClick={()=>step(-1)}><ArrowLeft size={19}/></button>
        <span>0{index+1} / 0{selection.length}</span>
        <button aria-label="Trabajo siguiente" onClick={()=>step(1)}><ArrowRight size={19}/></button>
      </div>
    </div>
  </section>
}
