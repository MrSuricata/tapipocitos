import { useState, useEffect, useLayoutEffect, lazy, Suspense, startTransition, type ComponentProps } from 'react'
import { Toaster } from '@/components/ui/sonner'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { About } from '@/components/About'
import { Catalogo, galleryHref } from '@/components/Catalogo'
import { TemporadaExterior } from '@/components/TemporadaExterior'
import { Products } from '@/components/Products'
import { Contact } from '@/components/Contact'
import { TrabajosDestacados } from '@/components/TrabajosDestacados'
import { Testimonials } from '@/components/Testimonials'
import { Faq } from '@/components/Faq'
import { ScrollProgress } from '@/components/ScrollProgress'
// Admin is code-split: visitors never download it.
const AdminLogin = lazy(() => import('@/components/admin/AdminLogin').then((m) => ({ default: m.AdminLogin })))
const AdminLayout = lazy(() => import('@/components/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })))
const AdminDashboard = lazy(() => import('@/components/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })))
const AdminProducts = lazy(() => import('@/components/admin/AdminProducts').then((m) => ({ default: m.AdminProducts })))
const AdminProjects = lazy(() => import('@/components/admin/AdminProjects').then((m) => ({ default: m.AdminProjects })))
const AdminTestimonials = lazy(() => import('@/components/admin/AdminTestimonials').then((m) => ({ default: m.AdminTestimonials })))
const AdminLeads = lazy(() => import('@/components/admin/AdminLeads').then((m) => ({ default: m.AdminLeads })))
const AdminAgenda = lazy(() => import('@/components/admin/AdminAgenda').then((m) => ({ default: m.AdminAgenda })))
const AdminInvoice = lazy(() => import('@/components/admin/AdminInvoice').then((m) => ({ default: m.AdminInvoice })))
const AdminSettings = lazy(() => import('@/components/admin/AdminSettings').then((m) => ({ default: m.AdminSettings })))
import { useAuth } from '@/lib/auth'
import { getSettings, applyTheme } from '@/lib/settings'
import { toast } from 'sonner'

type View = 'home' | 'about' | 'services' | 'products' | 'gallery' | 'contact' | 'admin'
type AdminView = 'dashboard' | 'products' | 'projects' | 'testimonials' | 'leads' | 'agenda' | 'invoice' | 'settings'

const publicPaths = {
  home: 'inicio',
  about: 'nosotros',
  services: 'servicios',
  products: 'productos',
  gallery: 'trabajos',
  contact: 'contacto',
} as const

type Route = {
  view: View
  filter?: string
  projectId?: string
  contactData?: ComponentProps<typeof Contact>['prefilledData']
  scrollY?: number
}

function readRoute(): Route {
  const { hash, pathname } = window.location
  if (hash === '#admin' || pathname.replace(/\/+$/, '') === '/admin') return { view: 'admin' }

  const [path, query] = hash.slice(1).split('?')
  const [name, id] = path.split('/')
  const view = (Object.keys(publicPaths) as Array<keyof typeof publicPaths>)
    .find((key) => publicPaths[key] === name) ?? 'home'
  const route: Route = { view, scrollY: window.history.state?.scrollY }
  if (view === 'gallery') {
    route.filter = new URLSearchParams(query).get('tipo') || undefined
    if (id) {
      try {
        route.projectId = decodeURIComponent(id)
      } catch {
        // Un enlace mal codificado también debe dejar accesible el índice.
        route.projectId = id
      }
    }
  }
  if (view === 'contact') route.contactData = window.history.state?.contactData
  return route
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const { view: currentView, contactData } = route
  // La agenda es la pantalla de entrada del admin: el día organizado de una.
  const [adminView, setAdminView] = useState<AdminView>('agenda')
  const { login, logout, isAuthenticated } = useAuth()

  const handleNavigation = (view: string, data?: any) => {
    const path = publicPaths[view as keyof typeof publicPaths]
    if (!path) return
    const href = view === 'gallery'
      ? galleryHref(typeof data === 'string' ? data : data?.filter, data?.projectId)
      : '#' + path
    // Guardamos el presupuesto en el historial de esta pestaña, nunca en la URL.
    const state = view === 'contact' && data ? { contactData: data } : null
    const history = window.history
    if (window.location.hash === href) {
      history.replaceState(state, '', href)
    } else {
      history.replaceState({ ...history.state, scrollY: window.scrollY }, '')
      history.pushState(state, '', href)
    }
    startTransition(() => setRoute(readRoute()))
  }

  useEffect(() => {
    const sync = () => startTransition(() => setRoute(readRoute()))
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  useLayoutEffect(() => {
    if (route.view === 'admin') return
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    window.scrollTo({ top: route.scrollY ?? 0, behavior: 'instant' })
    return () => { window.history.scrollRestoration = previous }
  }, [route])

  const handleLogin = async (password: string) => {
    const success = await login(password)
    if (success) {
      toast.success('Sesión iniciada correctamente')
      setRoute({ view: 'admin' })
      window.history.replaceState(null, '', '/admin')
    } else {
      toast.error('Contraseña incorrecta')
    }
  }

  const handleLogout = () => {
    logout()
    toast.success('Sesión cerrada')
    setRoute({ view: 'home' })
    window.history.replaceState(null, '', '/')
  }

  // Modo cómodo: el admin se muestra con escala +12% (ver html.admin-zoom).
  useEffect(() => {
    document.documentElement.classList.toggle('admin-zoom', currentView === 'admin')
    return () => document.documentElement.classList.remove('admin-zoom')
  }, [currentView])

  // Personalización: aplicar el tema elegido apenas carga la app.
  useEffect(() => {
    getSettings().then((s) => applyTheme(s.theme))
  }, [])

  if (currentView === 'admin') {
    const adminFallback = (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0EB]">
        <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
      </div>
    )
    if (!isAuthenticated()) {
      return (
        <>
          <Suspense fallback={adminFallback}>
            <AdminLogin onLogin={handleLogin} />
          </Suspense>
          <Toaster />
        </>
      )
    }

    // Cambiar de sección dentro de una transición: React deja la sección
    // vieja visible mientras baja el chunk lazy de la nueva (sin parpadeo).
    const handleAdminViewChange = (view: string) =>
      startTransition(() => setAdminView(view as AdminView))

    // Fallback chico SOLO para la zona de contenido: el sidebar no se desmonta.
    const sectionFallback = (
      <div className="flex items-center justify-center py-24">
        <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
      </div>
    )

    return (
      <>
        <Suspense fallback={adminFallback}>
        <AdminLayout
          currentView={adminView}
          onViewChange={handleAdminViewChange}
          onLogout={handleLogout}
          onBackToSite={() => {
            setRoute({ view: 'home' })
            window.history.replaceState(null, '', '/')
          }}
        >
          <Suspense fallback={sectionFallback}>
            {adminView === 'dashboard' && <AdminDashboard onNavigate={handleAdminViewChange} />}
            {adminView === 'products' && <AdminProducts />}
            {adminView === 'projects' && <AdminProjects />}
            {adminView === 'testimonials' && <AdminTestimonials />}
            {adminView === 'leads' && <AdminLeads />}
            {adminView === 'agenda' && <AdminAgenda />}
            {adminView === 'invoice' && <AdminInvoice />}
            {adminView === 'settings' && <AdminSettings />}
          </Suspense>
        </AdminLayout>
        </Suspense>
        <Toaster />
      </>
    )
  }

  return (
    <>
      <ScrollProgress />
      <div className="min-h-screen">
        <Navbar currentView={currentView} onNavigate={handleNavigation} />

        {currentView === 'home' && (
          <>
            <Hero onNavigate={handleNavigation} />
            <TrabajosDestacados />
            <TemporadaExterior />
            <Services onNavigate={handleNavigation} />
            <Testimonials />
            <Faq />
            <Contact />
          </>
        )}

        {currentView === 'about' && <About />}

        {currentView === 'services' && <Services onNavigate={handleNavigation} />}

        {currentView === 'products' && (
          <div className="pt-20">
            <Products onNavigate={handleNavigation} />
          </div>
        )}

        {currentView === 'gallery' && (
          <div className="pt-20">
            <Catalogo onNavigate={handleNavigation} filter={route.filter} projectId={route.projectId} />
          </div>
        )}

        {currentView === 'contact' && (
          <div className="pt-20">
            <Contact prefilledData={contactData} />
          </div>
        )}

        <Footer onNavigate={handleNavigation} />
      </div>
      <Toaster />
    </>
  )
}

export default App
