function Placeholder({ title, children }) {
  return (
    <section>
      <p className="kicker">Coming soon</p>
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 text-slate-600">{children}</p>
    </section>
  )
}

export function MyTripsPage() {
  return <Placeholder title="My Trips">Your saved travel plans will appear here.</Placeholder>
}

export function CreateTripPage() {
  return <Placeholder title="Create Trip">You’ll be able to choose a destination, dates and budget here.</Placeholder>
}

export function ProfilePage() {
  return <Placeholder title="Profile">You’ll be able to manage your account details here.</Placeholder>
}
