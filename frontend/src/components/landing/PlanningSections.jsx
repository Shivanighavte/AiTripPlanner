import { Link } from 'react-router-dom'
﻿import {
  CalendarX, Wallet, CloudRain, Map, Sparkles, Calculator, CloudSun,
  Route, ClipboardCheck, Compass, ArrowRight,
} from 'lucide-react'

const problems = [
  [CalendarX, 'Seasonal closures', 'Flag activities that may be closed on your dates and suggest another way to spend the day.'],
  [Wallet, 'Unexpected costs', 'Include accommodation, meals and local transport in your daily estimate.'],
  [CloudRain, 'Bad weather', 'Highlight weather risks and suggest indoor alternatives for outdoor plans.'],
  [Map, 'Too much backtracking', 'Group nearby stops and leave time for the journey between them.'],
]

const features = [
  [Sparkles, 'Personalized AI itineraries', 'Build a day-by-day plan around your interests, pace and available time.'],
  [Calculator, 'Smart budget estimates', 'Compare estimated spending by category against your trip budget.'],
  [CloudSun, 'Weather and seasons', 'See how seasonal conditions could affect your activities.'],
  [Route, 'Routes and distances', 'Review distances and travel time between stops before you commit.'],
  [ClipboardCheck, 'Trip feasibility', 'Spot days that stretch your time or budget and see what to adjust.'],
  [Compass, 'Alternative destinations', 'Explore similar places that may better suit your dates and budget.'],
]

const steps = [
  ['Tell us about your trip', 'Enter your dates, budget, starting point and interests.'],
  ['Analyze the options', 'TripPilot AI would compare travel times, costs and seasonal conditions.'],
  ['Generate your itinerary', 'AI would organize your choices into a personal daily schedule.'],
  ['Review your plan', 'Check risks, weigh alternatives and decide what works for you.'],
]

function PlanningCard({ item: [Icon, title, description], featured }) {
  return (
    <article className={featured ? 'rounded-2xl border border-slate-200 bg-white p-7 transition hover:shadow-md' : ''}>
      <div className="mb-5 w-fit rounded-2xl bg-green-50 p-3 text-green-700"><Icon /></div>
      <h3 className="text-xl font-bold tracking-tight">{title}</h3>
      <p className="mt-2 leading-relaxed text-slate-600">{description}</p>
    </article>
  )
}

export function Problems() {
  return (
    <section className="wrap py-20">
      <div className="text-center">
        <p className="kicker">Travel challenges</p>
        <h2>What can throw a trip off course?</h2>
        <p className="mt-4 text-slate-600">Here’s how TripPilot AI is designed to help you plan ahead.</p>
      </div>
      <div className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map(item => <PlanningCard key={item[1]} item={item} />)}
      </div>
    </section>
  )
}

export function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20">
      <div className="wrap">
        <p className="kicker">Planned features</p>
        <h2>From a travel idea to a workable plan</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(item => <PlanningCard key={item[1]} item={item} featured />)}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="steps" className="wrap py-20">
      <p className="kicker">How it works</p>
      <h2>Your trip in four steps</h2>
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([title, description], i) => (
          <li key={title} className="border-t border-slate-200 pt-5">
            <span className="font-bold text-green-700">0{i + 1}</span>
            <h3 className="mt-3 text-xl font-bold">{title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function CallToAction() {
  return (
    <section className="bg-navy px-5 py-16 text-center text-white">
      <h2>Where will you go next?</h2>
      <Link className="action mt-7" to="/register">Start Planning <ArrowRight size={18} /></Link>
    </section>
  )
}
