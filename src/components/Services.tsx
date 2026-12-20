import { ArrowUpRight, ArrowRight } from '@phosphor-icons/react'

const servicios = [
  ['Tapizado y retapizado','Si te gusta la forma de tu sillón pero el asiento se hunde o la tela ya dio todo, revisamos la base y el relleno antes de elegir el tapizado.','sofa-verde'],
  ['Restauración de muebles','Abrimos la pieza para ver qué se puede conservar. Trabajamos la estructura, los rellenos y las terminaciones respetando el diseño original.','chesterfield-bordo'],
  ['Diseño de interiores','Combinamos el tamaño, el color y la textura de sofás, almohadones y respaldos con la luz y los materiales de cada ambiente.','respaldo-paneles'],
  ['Proyectos especiales','Trabajamos con particulares y estudios de arquitectura. Podemos partir de un plano, una foto del lugar o un croquis con medidas.','montevideo-shopping'],
]

export function Services({onNavigate}: {onNavigate: (view:string, data?:any)=>void}) {
  return <section id="services" className="tp-service tp-wrap">
    <div>
      <p className="tp-kicker">Servicios</p>
      <h2 className="tp-title">¿Qué querés <em>hacer?</em></h2>
      <p>Para empezar, nos sirve una foto del mueble o del espacio y una idea de las medidas.</p>
      <a className="tp-more" href="#nosotros">Conocé el taller <ArrowRight/></a>
    </div>
    <div>{servicios.map(([title,body,id],i)=><details key={id} name="servicios" open={i===0}>
      <summary><span>0{i+1}</span>{title}</summary>
      <p>{body}</p>
      <div className="tp-actions">
        <a className="tp-more" href={'#trabajos/'+id}>Ver un ejemplo <ArrowUpRight/></a>
        <button className="tp-more" onClick={()=>onNavigate('contact',{subject:'Consulta sobre '+title.toLowerCase()})}>Pedir presupuesto <ArrowRight/></button>
      </div>
    </details>)}</div>
  </section>
}
