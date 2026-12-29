import { Link } from 'react-router-dom'
﻿import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import lake from '../../assets/lake.jpg'
import hills from '../../assets/hills.jpg'
import peak from '../../assets/peak.jpg'

const scenes = [lake, hills, peak]

export default function Hero() {
  const [index, setIndex] = useState(0)
  return (
    <section className="relative isolate flex min-h-[clamp(600px,76svh,820px)] items-center bg-navy text-white">
      <img key={index} src={scenes[index]} alt="" fetchPriority="high"
        className="scene absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-navy/65 to-navy/25 md:via-navy/50 md:to-transparent" />
      <div className="wrap relative py-24">
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em]">
          <Sparkles size={19} className="text-green-300" /> AI-powered trip planning
        </p>
        <h1 className="text-[clamp(2.55rem,7vw,6rem)] leading-[1.04] font-bold tracking-[-.055em]">
          Plan smarter.<br />Travel better<span className="text-emerald">.</span>
        </h1>
        <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-white/95 md:text-xl">
          Create personalized, budget-aware and season-aware travel plans. Know where to go, when to travel, and how much your adventure may cost.
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Link to="/register" className="action py-4">Start Planning <ArrowRight size={20} /></Link>
          <a href="#features" className="rounded-full border border-white/70 bg-navy/25 px-7 py-4 text-center font-semibold backdrop-blur-sm transition hover:bg-white hover:text-navy">Explore Features</a>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-6 wrap flex items-center justify-end gap-3">
        <span aria-live="polite" className="mr-2 rounded-full bg-navy/50 px-3 py-1 text-sm tabular-nums">0{index + 1} / 03</span>
        {[ChevronLeft, ChevronRight].map((Icon, i) => (
          <button key={i} aria-label={i ? 'Next landscape' : 'Previous landscape'}
            onClick={() => setIndex((index + (i ? 1 : -1) + scenes.length) % scenes.length)}
            className="rounded-full border border-white/60 bg-navy/40 p-2.5 hover:bg-navy">
            <Icon size={20} />
          </button>
        ))}
      </div>
    </section>
  )
}
