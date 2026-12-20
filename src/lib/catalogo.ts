import { TALLER } from '@/lib/taller'
// Catálogo de trabajos — contenido curado con fotos reales del taller.
// Vive en el código (no en Supabase) para que el catálogo nunca quede vacío
// aunque la base se pause. Los trabajos que se carguen desde Admin → Trabajos
// se agregan al final automáticamente (ver Catalogo.tsx).

export interface CatalogoTrabajo {
  id: string
  titulo: string
  /** Segunda línea del título, en itálica */
  tituloItalica?: string
  categoria: string
  texto: string
  detalles: { label: string; valor: string }[]
  /** La primera es la foto principal de la página */
  fotos: { src: string; alt: string }[]
}

const F = '/fotos/trabajos/'

export const CATALOGO: CatalogoTrabajo[] = [
  {
    id: 'chesterfield-bordo',
    titulo: 'Chesterfield',
    tituloItalica: 'en cuero bordó',
    categoria: 'Restauración',
    texto:
      'Llegó cansado y se fue entero. Desarmamos, rehicimos la base y el relleno, y volvimos a armar el capitoné botón por botón, respetando el diseño original.',
    detalles: [
      { label: 'Trabajo', valor: 'Restauración completa' },
      { label: 'Material', valor: 'Cuero' },
      { label: 'Detalle', valor: 'Capitoné a mano' },
    ],
    fotos: [
      { src: F + 'chesterfield-bordo-patio.jpg', alt: 'Sofá Chesterfield de cuero bordó terminado' },
      { src: F + 'chesterfield-proceso-1.jpg', alt: 'El Chesterfield desarmado en el taller' },
      { src: F + 'chesterfield-proceso-2.jpg', alt: 'Base y relleno nuevos del Chesterfield' },
      { src: F + 'chesterfield-bordo-lateral.jpg', alt: 'Vista lateral del Chesterfield terminado' },
    ],
  },
  {
    id: 'butacas-rayadas',
    titulo: 'Butaca Leopoldo',
    tituloItalica: 'a rayas finas',
    categoria: 'Sillones',
    texto:
      'Un par de butacas Leopoldo, de respaldo envolvente, tapizadas en una tela clara de rayas finas. Las rayas se alinean de pieza a pieza para que el dibujo no se corte.',
    detalles: [
      { label: 'Trabajo', valor: 'Tapizado completo' },
      { label: 'Tela', valor: 'Rayada clara' },
      { label: 'Patas', valor: 'Madera natural' },
    ],
    fotos: [
      { src: F + 'butacas-rayadas-par.jpg', alt: 'Par de butacas Leopoldo blancas con rayas finas' },
      { src: F + 'butacas-rayadas-detalle.jpg', alt: 'Detalle de una butaca Leopoldo' },
      { src: F + 'butacas-rayadas-patio.jpg', alt: 'Las dos butacas Leopoldo en el patio' },
    ],
  },
  {
    id: 'sofa-verde',
    titulo: 'Sofá verde',
    tituloItalica: 'con faldón',
    categoria: 'Sofás',
    texto:
      'Tres cuerpos y un faldón que llega hasta el piso. Los almohadones a rayas retoman el verde del tapizado y el vivo claro dibuja cada borde.',
    detalles: [
      { label: 'Trabajo', valor: 'Retapizado' },
      { label: 'Color', valor: 'Verde salvia' },
      { label: 'Detalle', valor: 'Faldón y almohadones' },
    ],
    fotos: [
      { src: F + 'sofa-verde-faldon.jpg', alt: 'Sofá verde de tres cuerpos con faldón' },
      { src: F + 'sofa-verde-faldon-2.jpg', alt: 'Sofá verde visto en diagonal' },
      { src: F + 'almohadones-rayados.jpg', alt: 'Almohadones rayados sobre el sofá verde' },
    ],
  },
  {
    id: 'sofa-azul',
    titulo: 'Sofá azul',
    tituloItalica: 'líneas rectas',
    categoria: 'Sofás',
    texto:
      'Líneas simples, almohadones firmes y un azul que se lleva bien con la madera. Recién salido del taller.',
    detalles: [
      { label: 'Trabajo', valor: 'A medida' },
      { label: 'Color', valor: 'Azul' },
      { label: 'Estilo', valor: 'Moderno' },
    ],
    fotos: [
      { src: F + 'sofa-azul.jpg', alt: 'Sofá azul de líneas rectas' },
      { src: F + 'sofa-azul-frente.jpg', alt: 'Sofá azul de frente' },
      { src: F + 'sofa-azul-respaldo.jpg', alt: 'Respaldo del sofá azul' },
    ],
  },
  {
    id: 'almohadones',
    titulo: 'Almohadones',
    tituloItalica: 'de todo tipo',
    categoria: 'Almohadones',
    texto:
      'A juego o en contraste, con vivo, con volado o lisos. Funda con cierre para sacarla y lavarla. También para exterior: reposeras, camastros y bancos.',
    detalles: [
      { label: 'Terminación', valor: 'Vivo, volado o lisa' },
      { label: 'Funda', valor: 'Con cierre' },
      { label: 'Uso', valor: 'Interior y exterior' },
    ],
    fotos: [
      { src: F + 'almohadones-verde-vivo.jpg', alt: 'Almohadones verdes con vivo crudo' },
      { src: F + 'almohadones-oliva.jpg', alt: 'Almohadones color oliva' },
      { src: F + 'almohadon-vivo-detalle.jpg', alt: 'Detalle del vivo de un almohadón' },
      { src: F + 'banco-curvo-almohadones.jpg', alt: 'Banco curvo con almohadones' },
    ],
  },
  {
    id: 'recibidor',
    titulo: 'Recibidor',
    tituloItalica: 'a medida',
    categoria: 'Proyectos especiales',
    texto:
      'En esta entrada, el asiento del banco hace de tapa del baúl. Lo tapizamos con una tela a rayas y un vivo oscuro que recorre todo el borde.',
    detalles: [
      { label: 'Trabajo', valor: 'Diseño y tapizado' },
      { label: 'Asiento', valor: 'Rayado, con vivo' },
      { label: 'Extra', valor: 'Baúl de guardado' },
    ],
    fotos: [
      { src: F + 'recibidor-banco.jpg', alt: 'Recibidor con banco tapizado y perchero' },
      { src: F + 'recibidor-baul.jpg', alt: 'Banco abierto con baúl de guardado' },
      { src: F + 'recibidor-detalle.jpg', alt: 'Detalle del asiento rayado' },
    ],
  },
  {
    id: 'taller',
    titulo: 'Lo que',
    tituloItalica: 'no se ve',
    categoria: 'Desde el taller',
    texto:
      'Al abrir el asiento revisamos la estructura. Si hace falta, reforzamos la base antes de colocar el relleno y la tela.',
    detalles: [
      { label: 'Taller', valor: TALLER.ubicacion },
      { label: 'Oficio', valor: 'Tres generaciones' },
    ],
    fotos: [
      { src: F + 'chesterfield-amarillo-estructura.jpg', alt: 'Chesterfield con la estructura a la vista' },
      { src: F + 'taller-tachas.jpg', alt: 'Tachas y herramientas en el banco del taller' },
    ],
  },
  {
    id: 'banquetas-punta-del-este',
    titulo: 'Banqueta curva',
    tituloItalica: 'en Punta del Este',
    categoria: 'Proyectos especiales',
    texto: 'El asiento color suela recorre toda la curva. En el respaldo, tres franjas terracota siguen el mismo giro y envuelven la mesa. Así se ve la pieza en el taller y en el salón.',
    detalles: [
      {label:'Forma',valor:'Semicircular'},
      {label:'Detalle',valor:'Respaldo en franjas'},
    ],
    fotos: [
      {src:F+'curvo-pde-taller.jpg',alt:'Encuentro del asiento color suela y el respaldo terracota en el taller'},
      {src:F+'curvo-pde-salon.jpg',alt:'Banqueta curva instalada en el salón de Punta del Este'},
    ],
  },
  {
    id: 'banco-curvo',
    titulo: 'Un banco',
    tituloItalica: 'que dobla la esquina',
    categoria: 'Almohadones',
    texto: 'En los tramos rectos bastan el largo y el fondo. Para el rincón hay que copiar la curva del banco. Acá dividimos el asiento verde en piezas que se pueden levantar por separado.',
    detalles: [
      {label:'Trabajo',valor:'Asientos a medida'},
      {label:'Base',valor:'Banco de madera'},
    ],
    fotos: [
      {src:F+'banco-verde-curvo.jpg',alt:'Banqueta de madera en L con asientos verdes a medida'},
      {src:F+'banco-verde-curvo-detalle.jpg',alt:'Unión de los almohadones en la curva del banco'},
    ],
  },
  {
    id: 'esquinero',
    titulo: '¿Puf suelto',
    tituloItalica: 'o chaise longue?',
    categoria: 'Sofás',
    texto: 'En el primer living, el puf sirve para apoyar los pies o sumar otro asiento. En el segundo, la chaise longue deja un rincón fijo para recostarse. La clave es cuánto espacio te queda para pasar.',
    detalles: [{label:'Formato',valor:'Esquineros'},{label:'Opciones',valor:'Puf o chaise longue'}],
    fotos: [
      {src:'/fotos/sofas/sofa-esquinero-beige-ottoman-hogar.jpg',alt:'Esquinero beige con puf independiente'},
      {src:'/fotos/sofas/sofa-esquinero-gris-hogar-living.jpg',alt:'Esquinero gris con chaise longue en el living'},
      {src:'/fotos/sofas/sofa-esquinero-gris-hogar-detalle.jpg',alt:'Detalle del tapizado del esquinero'},
    ],
  },
  {
    id: 'respaldo-paneles',
    titulo: 'Respaldo',
    tituloItalica: 'de pared a pared',
    categoria: 'Proyectos especiales',
    texto: 'Los paneles verticales marcan un ritmo en la pared del dormitorio. El tapizado dorado continúa a los dos lados de la cama, por detrás de las lámparas.',
    detalles: [{label:'Formato',valor:'A medida'},{label:'Detalle',valor:'Paneles verticales'}],
    fotos: [{src:F+'respaldo-paneles-dorado.jpg',alt:'Respaldo dorado de paneles verticales entre dos lámparas'}],
  },
  {
    id: 'montevideo-shopping',
    titulo: 'Un banco circular',
    tituloItalica: 'en Montevideo Shopping',
    categoria: 'Proyectos especiales',
    texto: 'Una misma pieza repetida en distintos colores forma un círculo. El respaldo queda hacia el centro para que cada persona pueda sentarse mirando hacia afuera.',
    detalles: [{label:'Uso',valor:'Espacio comercial'},{label:'Formato',valor:'Modular'}],
    fotos: [
      {src:F+'shopping-redondo.jpg',alt:'Banco circular en tonos naranja, mostaza y verde'},
      {src:F+'shopping-redondo-taller.jpg',alt:'Módulos tapizados en el taller'},
      {src:F+'shopping-redondo-arriba.jpg',alt:'Vista superior del encuentro de los módulos'},
    ],
  },
]
