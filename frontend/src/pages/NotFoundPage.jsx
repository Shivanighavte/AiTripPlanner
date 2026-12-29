import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center bg-slate-50 p-6">
      <p className="kicker">404</p>
      <h1 className="mb-6 text-4xl font-bold tracking-tight">Page not found</h1>
      <Link className="action" to="/">Back to home</Link>
    </main>
  )
}
