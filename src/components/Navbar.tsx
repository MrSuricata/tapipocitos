import { WhatsAppFab } from '@/components/WhatsAppFab'
import { useState, type MouseEvent } from 'react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { List, ShoppingBag, GearSix, ArrowUpRight } from '@phosphor-icons/react'
import { useCart, buildQuoteMessage } from '@/lib/cart'
import { CartSheet } from '@/components/CartSheet'
import { TALLER, whatsapp } from '@/lib/taller'

const destinations = [
  ['home','inicio','Inicio'], ['gallery','trabajos','Trabajos'],
  ['services','servicios','Servicios'], ['products','productos','Productos'],
  ['about','nosotros','Nosotros'], ['contact','contacto','Contacto'],
]

export function Navbar({ currentView, onNavigate }: {
  currentView: string
  onNavigate: (view: string, data?: any) => void
}) {
  const [mobile, setMobile] = useState(false)
  const [cart, setCart] = useState(false)
  const { items, count } = useCart()
  function navigate(e: MouseEvent, id: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    setMobile(false)
    onNavigate(id)
  }
  const links = destinations.map(([id, hash, label]) =>
    <a key={id} href={'#'+hash} onClick={e => navigate(e,id)}
      aria-current={currentView===id?'page':undefined}>{label}</a>)
  return <>
    <header className="tp-header">
      <a className="tp-wordmark" href="#inicio" onClick={e => navigate(e,'home')}>
        <img src="/marca/logo-horizontal-marron.png" alt="Tapipocitos, inicio" />
      </a>
      <nav aria-label="Menú principal">{links}</nav>
      <div className="tp-tools">
        <a className="tp-admin" href="/admin" title="Panel de administración" aria-label="Panel de administración"><GearSix size={20}/></a>
        <WhatsAppFab />
        <button onClick={()=>setCart(true)} aria-label={'Abrir presupuesto ('+count+')'}>
          <ShoppingBag size={24}/>{count>0 && <span>{count}</span>}
        </button>
        <Sheet open={mobile} onOpenChange={setMobile}>
          <SheetTrigger className="tp-hamb" aria-label="Abrir menú"><List size={27}/></SheetTrigger>
          <SheetContent className="px-7 py-12 overflow-y-auto" aria-describedby={undefined}>
            <SheetTitle>Tapipocitos</SheetTitle>
            <nav aria-label="Secciones" className="tp-mobile">{links}</nav>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center text-sm font-semibold">
              WhatsApp {TALLER.telefono} <ArrowUpRight/>
            </a>
            <a className="flex items-center gap-2 text-sm py-3" href="/admin"><GearSix size={19}/> Administración</a>
          </SheetContent>
        </Sheet>
      </div>
    </header>
    <CartSheet open={cart} onOpenChange={setCart} onRequestForm={() => {
      setCart(false)
      onNavigate('contact',{subject:'Pedido de presupuesto',message:buildQuoteMessage(items)})
    }}/>
  </>
}
