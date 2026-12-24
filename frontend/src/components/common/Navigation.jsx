import { useState } from 'react'
import { ArrowUpRight, Menu, Navigation, X } from 'lucide-react'

function Brand() {
  return (
    <a href="#home" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
      <Navigation className="size-8 fill-emerald text-emerald" />
      <span>TripPilot <span className="text-green-600">AI</span></span>
    </a>
  )
}

function Links() {
  return Object.entries({ home: 'Home', features: 'Features', steps: 'How It Works' }).map(
    ([id, label]) => <a key={id} href={`#${id}`} className="hover:text-green-700">{label}</a>
  )
}

export function Navbar({ onLogin, onStart }) {
  const [open, setOpen] = useState(false)
  return (
    <header id="home" className="relative z-10 bg-white" onKeyDown={e => {
      if (e.key === 'Escape') setOpen(false)
    }}>
      <div className="wrap flex h-18 items-center justify-between lg:h-20" onClick={e => {
        if (e.target.closest('a, nav button')) setOpen(false)
      }}>
        <Brand />
        <button aria-label="Toggle navigation" aria-expanded={open} aria-controls="navigation"
          className="p-2 lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-5 bg-white px-[6%] py-6 font-semibold shadow-lg lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:p-0 lg:shadow-none`}>
          <div className="flex flex-col gap-5 lg:mx-auto lg:flex-row lg:gap-10"><Links /></div>
          <button className="text-left hover:text-green-700" onClick={onLogin}>Login</button>
          <button className="action" onClick={onStart}>Get Started <ArrowUpRight size={18} /></button>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
      <Brand />
      <nav aria-label="Footer" className="flex flex-wrap gap-6 font-medium"><Links /></nav>
    </footer>
  )
}


