import { Link } from 'react-router-dom'
import { CalendarClock, CircleCheck, Map, MapPinned, Plus, Wallet } from 'lucide-react'

const metrics = [
  ['Total trips', Map],
  ['Upcoming trips', CalendarClock],
  ['Completed trips', CircleCheck],
  ['Estimated expenses', Wallet],
]

export default function DashboardPage() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Welcome to TripPilot AI</h1>
          <p className="mt-2 text-slate-600">Dashboard preview · Trip totals and expenses are unavailable.</p>
        </div>
        <Link to="/trips/new" className="action"><Plus size={20} /> Create New Trip</Link>
      </div>
      <dl className="my-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, Icon]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="flex items-center gap-3 font-medium">
              <Icon className="size-10 shrink-0 rounded-xl bg-green-50 p-2 text-green-700" />{label}
            </dt>
            <dd className="mt-4 text-3xl font-bold">—</dd>
          </div>
        ))}
      </dl>
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-2xl md:text-2xl">Recent trips</h2>
        <div className="mx-auto max-w-sm py-12 text-center">
          <MapPinned className="mx-auto mb-4 size-14 text-green-700" />
          <h3 className="text-xl font-semibold">No trips in this preview</h3>
          <p className="mt-2 text-slate-600">Once trip planning is available, your latest itineraries will appear here.</p>
        </div>
      </section>
    </>
  )
}
