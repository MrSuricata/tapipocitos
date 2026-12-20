import { useState } from 'react'
import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react'
import { whatsapp } from '@/lib/taller'

const medidas = ['Ancho', 'Fondo', 'Espesor']

export function TemporadaExterior() {
  const [values,setValues] = useState(['','',''])
  const completas = values.flatMap((v,i) => v.trim() ? [medidas[i]+': '+v.trim()+' cm'] : [])
  const url = whatsapp('Hola, Tapipocitos. Quiero consultar por almohadones de exterior a medida.'+
    (completas.length ? '\n'+completas.join('\n') : ' ¿Me ayudan a tomar las medidas?'))
  return <section className="tp-summer tp-wrap" aria-labelledby="exterior">
    <img className="tp-outside" src="/fotos/trabajos/almohadones-verde-vivo.jpg" loading="lazy" alt="Almohadones verdes con el borde en crudo"/>
    <div className="tp-measure">
      <p className="tp-kicker">Exterior a medida</p>
      <h2 className="tp-title" id="exterior">Para el patio <em>o la terraza.</em></h2>
      <p>Hacemos almohadones y colchonetas para bancos, reposeras y camastros. Si ya tenés las medidas, sumalas a tu consulta.</p>
      <details>
        <summary>¿Cómo mido el asiento?</summary>
        <p>Medí de lado a lado para el ancho y desde el borde de adelante hasta el respaldo para el fondo. El espesor es la altura del almohadón. Si hay una curva, adjuntá una foto en WhatsApp.</p>
      </details>
      <form action="https://wa.me/" onSubmit={e=>{e.preventDefault();window.open(url,'_blank','noopener,noreferrer')}}>
        <div className="tp-dims">{medidas.map((name,i)=>
          <label key={name}>{name}
            <span><input aria-label={name+' en centímetros'} inputMode="decimal" maxLength={7} placeholder="—"
              pattern="[0-9]{1,4}([.,][0-9]{1,2})?" title="Usá un número en centímetros, por ejemplo 45,5"
              value={values[i]} onChange={e=>{
                e.target.setCustomValidity(e.target.value && Number(e.target.value.replace(',','.'))<=0 ? 'Ingresá una medida mayor a cero.' : '')
                setValues(values.map((v,n)=>n===i?e.target.value:v))
              }}/> cm</span>
          </label>)}</div>
        <div className="tp-actions">
          <button type="submit" className="tp-btn"><WhatsappLogo size={21}/> Consultar por WhatsApp</button>
          <a href="#trabajos/almohadones" className="tp-more">Ver detalles <ArrowRight/></a>
        </div>
      </form>
    </div>
  </section>
}
