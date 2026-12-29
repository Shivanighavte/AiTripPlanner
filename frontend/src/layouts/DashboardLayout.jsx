import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeft, LayoutDashboard, Map, Menu, PlusCircle, User, X } from 'lucide-react'
import { Brand } from '../components/common/Navigation'

const links = [
  ['/dashboard', 'Dashboard', LayoutDashboard],
  ['/trips', 'My Trips', Map],
  ['/trips/new', 'Create Trip', PlusCircle],
  ['/profile', 'Profile', User],
]

function Sidebar({ close }) {
  return (
    <div className="flex min-h-dvh flex-col bg-navy p-5 text-white">
      <div className="flex h-10 items-center justify-between">
        <Brand to="/" />
        {close && <button aria-label="Close navigation" className="p-2" onClick={close}><X /></button>}
      </div>
      <nav aria-label="Dashboard" className="mt-10 space-y-2">
        {links.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end onClick={close}
            className="flex items-center gap-3 rounded-xl p-3 font-semibold hover:bg-white/10 aria-current-page:bg-emerald aria-current-page:text-navy">
            <Icon size={20} /> {label}
          </NavLink>
        ))}
      </nav>
      <Link className="mt-auto flex items-center gap-2 pt-8" to="/"><ArrowLeft size={18} /> Back to home</Link>
    </div>
  )
}

export default function DashboardLayout() {
  const drawer = useRef(null)
  const { pathname } = useLocation()
  const title = links.find(([path]) => pathname.toLowerCase().replace(/\/$/, '') === path)?.[1]

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => drawer.current.close()
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  return (
    <div className="min-h-dvh bg-slate-50 lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 overflow-auto lg:block"><Sidebar /></aside>
      <dialog ref={drawer} aria-label="Navigation" className="m-0 max-h-dvh w-72 bg-navy backdrop:bg-navy/60">
        <Sidebar close={() => drawer.current.close()} />
      </dialog>
      <header className="flex h-20 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-8">
        <button className="p-2 lg:hidden" aria-label="Open navigation" aria-haspopup="dialog"
          onClick={() => drawer.current.showModal()}><Menu /></button>
        <div className="lg:hidden"><Brand to="/" /></div>
        <span className="hidden text-lg font-semibold lg:block">{title}</span>
        <span className="ml-auto rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-800">Preview</span>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Outlet />
      </main>
    </div>
  )
}
