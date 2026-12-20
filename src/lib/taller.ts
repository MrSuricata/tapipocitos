const direccion = 'Pedro Cosío 2380 bis'
const ciudad = 'Montevideo'
const pais = 'Uruguay'
const ubicacion = [direccion, ciudad, pais].join(', ')
const consultaMapa = encodeURIComponent(ubicacion)
const internacional = '+59899264854'

// Los datos estáticos de búsqueda se reflejan también en el JSON-LD de index.html.
export const TALLER = {
  telefono: '099 264 854',
  internacional,
  direccion,
  ciudad,
  pais,
  ubicacion,
  email: 'tapipocitos@gmail.com',
  horario: 'Lunes a viernes de 8 a 17 h',
  instagram: 'https://www.instagram.com/tapipocitos/',
  facebook: 'https://www.facebook.com/tapipocitos',
  mapa: `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`,
  mapaEmbed: `https://maps.google.com/maps?q=${consultaMapa}&z=16&hl=es&output=embed`,
} as const

/** Recibe texto sin codificar, incluso cuando incluye saltos de línea. */
export function whatsapp(mensaje?: string): string {
  const texto = mensaje?.trim() || 'Hola, Tapipocitos. Quiero consultar por un trabajo de tapicería.'
  return `https://wa.me/${internacional.slice(1)}?text=${encodeURIComponent(texto)}`
}
